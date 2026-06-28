// ai-service.js -- AI fortune and outfit generation via Cloudflare Worker proxy
// Falls back to hardcoded data (config.js) when WORKER_URL is empty or request fails.

var AIService = (function () {

  function cacheKey(prefix, parts) {
    return "dailyforecast_" + prefix + "_" + parts.join("_");
  }

  function getCache(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      // Expire after the calendar day changes
      var today = new Date().toISOString().slice(0, 10);
      if (parsed.date !== today) {
        localStorage.removeItem(key);
        return null;
      }
      return parsed.data;
    } catch (e) {
      return null;
    }
  }

  function setCache(key, data) {
    try {
      var today = new Date().toISOString().slice(0, 10);
      localStorage.setItem(key, JSON.stringify({ date: today, data: data }));
    } catch (e) {
      // localStorage full or unavailable -- ignore
    }
  }

  async function callWorker(body) {
    if (!WORKER_URL) throw new Error("WORKER_URL not configured");
    var res = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    var json = await res.json();
    if (json.error) throw new Error(json.error);
    return json;
  }

  // Validate that fortune JSON has the required shape
  function isValidFortune(obj) {
    return obj && typeof obj.love === "string" && typeof obj.work === "string"
      && typeof obj.luck === "string" && typeof obj.color === "string"
      && typeof obj.overall === "number";
  }

  // Validate that outfit array has the required shape
  function isValidOutfits(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return false;
    return arr.every(function (o) {
      return o && typeof o.top === "string" && typeof o.style === "string"
        && Array.isArray(o.colors);
    });
  }

  /**
   * Generate an AI-powered fortune for a zodiac sign.
   * Returns { love, work, luck, color, overall, message, isAI }
   * Falls back to hardcoded generateFortune() on any error.
   */
  async function generateAIFortune(zodiacSign, zodiacIndex, dateStr, lang) {
    lang = lang || "cn";
    var key = cacheKey("fortune", [zodiacSign, dateStr, lang]);
    var cached = getCache(key);
    if (cached) return cached;

    try {
      var result = await callWorker({
        type: "fortune",
        params: { zodiacSign: zodiacSign, date: dateStr, lang: lang },
      });
      if (!isValidFortune(result)) throw new Error("Invalid fortune format");
      result.isAI = true;
      setCache(key, result);
      return result;
    } catch (e) {
      console.warn("AI fortune unavailable, using fallback:", e.message);
      var fallback = generateFortune(zodiacIndex, dateStr, lang);
      fallback.isAI = false;
      return fallback;
    }
  }

  /**
   * Generate AI-powered outfit recommendations for current weather.
   * weatherData: { temp, feelsLike, weatherCode, condition, humidity, windSpeed, uvIndex }
   * Returns { outfits: [...], isAI: bool }
   * Falls back to hardcoded getOutfitRecommendation() on any error.
   */
  async function generateAIOutfits(weatherData, cityName, dateStr, lang) {
    lang = lang || "cn";
    // Cache key includes weather signature so same conditions reuse cached outfits,
    // but a significant weather change triggers a fresh generation.
    var weatherSig = weatherData.temp + "_" + weatherData.feelsLike + "_" + weatherData.weatherCode;
    var key = cacheKey("outfit", [cityName, dateStr, weatherSig, lang]);
    var cached = getCache(key);
    if (cached) return cached;

    var isRainy = RAINY_CODES.indexOf(weatherData.weatherCode) !== -1;
    var isSnowy = SNOWY_CODES.indexOf(weatherData.weatherCode) !== -1;

    try {
      var result = await callWorker({
        type: "outfit",
        params: {
          temp: weatherData.temp,
          feelsLike: weatherData.feelsLike,
          condition: weatherData.condition,
          humidity: weatherData.humidity,
          windSpeed: weatherData.windSpeed,
          uvIndex: weatherData.uvIndex,
          isRainy: isRainy,
          isSnowy: isSnowy,
          lang: lang,
        },
      });
      if (!isValidOutfits(result)) throw new Error("Invalid outfit format");
      var data = { outfits: result, isAI: true };
      setCache(key, data);
      return data;
    } catch (e) {
      console.warn("AI outfits unavailable, using fallback:", e.message);
      var fallbackOutfits = getOutfitRecommendation(weatherData.temp, weatherData.weatherCode, isRainy, lang);
      return { outfits: fallbackOutfits, isAI: false };
    }
  }

  return {
    generateAIFortune: generateAIFortune,
    generateAIOutfits: generateAIOutfits,
  };
})();
