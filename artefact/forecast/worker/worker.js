// Cloudflare Worker: Gemini API proxy for fortune and outfit generation
// Deploy with: wrangler deploy
// Set secret with: wrangler secret put GEMINI_API_KEY

const ALLOWED_ORIGINS = [
  "https://brainfo.github.io",
  "http://localhost",
  "http://127.0.0.1",
];

function getCorsOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  if (ALLOWED_ORIGINS.some((allowed) => origin.startsWith(allowed))) {
    return origin;
  }
  return ALLOWED_ORIGINS[0];
}

function corsHeaders(request) {
  return {
    "Access-Control-Allow-Origin": getCorsOrigin(request),
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function buildFortunePrompt(zodiacSign, date, lang) {
  const isEn = lang === "en";
  const langInstruction = isEn
    ? "Write all text fields in English."
    : "Write all text fields in Chinese.";
  const colorExample = isEn
    ? "e.g. Coral Pink, Dusty Blue"
    : "e.g. 珊瑚粉, 雾霾蓝";

  return `You are a fun and creative daily horoscope writer for a fashion weather app.
Generate a daily fortune for zodiac sign "${zodiacSign}" on ${date}.
${langInstruction}

You MUST respond with ONLY valid JSON (no markdown, no code fences) in this exact format:
{
  "love": "a short love fortune with one emoji",
  "work": "a short work/career fortune with one emoji",
  "luck": "star rating like ★★★★☆",
  "color": "a lucky color name (${colorExample})",
  "overall": a number between 60 and 99,
  "message": "a one-sentence personalized daily message with emoji"
}

Be creative and specific to the date. Keep each fortune text under 20 characters. The overall score should feel meaningful, not always high.`;
}

function buildOutfitPrompt(params) {
  const { temp, feelsLike, condition, humidity, windSpeed, uvIndex, isSnowy, isRainy, lang } = params;
  const isEn = lang === "en";
  const langInstruction = isEn
    ? "Write all text fields (top, bottom, shoes, acc, style, reason) in English."
    : "Write all text fields (top, bottom, shoes, acc, style, reason) in Chinese.";
  const styleExample = isEn
    ? "e.g. French Elegance 🥐"
    : "e.g. 法式优雅风 🥐";

  return `You are a fashion stylist AI for a weather app. Given today's weather, recommend 3 outfit combinations.
${langInstruction}

Today's weather:
- Temperature: ${temp}C (feels like ${feelsLike}C)
- Condition: ${condition}
- Humidity: ${humidity}%
- Wind speed: ${windSpeed} km/h
- UV index: ${uvIndex}
- Rain: ${isRainy ? "yes" : "no"}
- Snow: ${isSnowy ? "yes" : "no"}

IMPORTANT: Consider ALL weather factors, not just temperature:
- High wind: suggest layers that won't blow open, secure accessories
- High UV: suggest sun protection (hats, sunglasses, UV-blocking fabrics)
- High humidity: suggest breathable, moisture-wicking fabrics
- Rain: waterproof shoes and umbrella
- Snow: warm waterproof boots, insulated layers
- Low feels-like vs actual temp: dress for feels-like temperature

You MUST respond with ONLY valid JSON (no markdown, no code fences) as an array of exactly 3 outfits:
[
  {
    "top": "top garment name",
    "bottom": "bottom garment name",
    "shoes": "shoe type",
    "acc": "accessories",
    "style": "style name with one emoji (${styleExample})",
    "colors": ["#hexcolor1", "#hexcolor2", "#hexcolor3"],
    "reason": "one sentence explaining why this outfit suits today's weather"
  }
]

Make each outfit a different style. Colors should be valid hex codes that match the outfit palette. The reason field should reference specific weather conditions.`;
}

async function callGemini(apiKey, prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.9,
        maxOutputTokens: 1024,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("No content in Gemini response");
  }

  // Strip markdown code fences if present
  const cleaned = text.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
  return JSON.parse(cleaned);
}

// Build a deterministic cache key from request type and params.
// Returns a URL string usable with the Cache API.
function buildCacheKey(type, params) {
  const sorted = JSON.stringify(params, Object.keys(params).sort());
  return `https://cache.internal/${type}/${encodeURIComponent(sorted)}`;
}

// Seconds remaining until midnight UTC -- used as cache TTL.
function secondsUntilMidnightUTC() {
  const now = new Date();
  const midnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
  return Math.max(60, Math.floor((midnight - now) / 1000));
}

export default {
  async fetch(request, env, ctx) {
    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders(request), "Content-Type": "application/json" },
      });
    }

    try {
      const body = await request.json();
      const { type, params } = body;

      if (!env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY not configured");
      }

      // Default lang to "cn" for backward compatibility
      const lang = params.lang || "cn";

      let prompt;
      if (type === "fortune") {
        prompt = buildFortunePrompt(params.zodiacSign, params.date, lang);
      } else if (type === "outfit") {
        prompt = buildOutfitPrompt(params);
      } else {
        return new Response(JSON.stringify({ error: "Invalid type. Use 'fortune' or 'outfit'." }), {
          status: 400,
          headers: { ...corsHeaders(request), "Content-Type": "application/json" },
        });
      }

      // Check the Cloudflare Cache API for a previous result
      const cache = caches.default;
      const cacheUrl = buildCacheKey(type, params);
      const cacheReq = new Request(cacheUrl);

      const cached = await cache.match(cacheReq);
      if (cached) {
        const cachedBody = await cached.text();
        return new Response(cachedBody, {
          status: 200,
          headers: { ...corsHeaders(request), "Content-Type": "application/json" },
        });
      }

      // Not cached -- call Gemini
      const result = await callGemini(env.GEMINI_API_KEY, prompt);
      const jsonBody = JSON.stringify(result);

      // Store in cache until midnight UTC
      const ttl = secondsUntilMidnightUTC();
      const cacheResp = new Response(jsonBody, {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": `s-maxage=${ttl}`,
        },
      });
      // Write to cache without blocking the response
      ctx.waitUntil(cache.put(cacheReq, cacheResp.clone()));

      return new Response(jsonBody, {
        status: 200,
        headers: { ...corsHeaders(request), "Content-Type": "application/json" },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message || "Internal error" }), {
        status: 500,
        headers: { ...corsHeaders(request), "Content-Type": "application/json" },
      });
    }
  },
};
