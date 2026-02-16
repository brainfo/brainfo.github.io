// config.js -- constants, lookup tables, and fallback logic for the weather app
// Set WORKER_URL to your deployed Cloudflare Worker URL to enable AI features.
// Leave empty string to use fallback (hardcoded) data only.
var WORKER_URL = "https://dailyforecast-ai.dailyforecast.workers.dev";

var WEATHER_CODES = {
  0: { icon: "☀️", label: "晴天", en: "Clear Sky" },
  1: { icon: "🌤️", label: "大部晴朗", en: "Mainly Clear" },
  2: { icon: "⛅", label: "多云", en: "Partly Cloudy" },
  3: { icon: "☁️", label: "阴天", en: "Overcast" },
  45: { icon: "🌫️", label: "雾", en: "Fog" },
  48: { icon: "🌫️", label: "雾凇", en: "Rime Fog" },
  51: { icon: "🌦️", label: "小毛雨", en: "Light Drizzle" },
  53: { icon: "🌦️", label: "中毛雨", en: "Moderate Drizzle" },
  55: { icon: "🌦️", label: "大毛雨", en: "Dense Drizzle" },
  61: { icon: "🌧️", label: "小雨", en: "Slight Rain" },
  63: { icon: "🌧️", label: "中雨", en: "Moderate Rain" },
  65: { icon: "🌧️", label: "大雨", en: "Heavy Rain" },
  71: { icon: "🌨️", label: "小雪", en: "Slight Snow" },
  73: { icon: "🌨️", label: "中雪", en: "Moderate Snow" },
  75: { icon: "❄️", label: "大雪", en: "Heavy Snow" },
  80: { icon: "🌧️", label: "阵雨", en: "Rain Showers" },
  81: { icon: "🌧️", label: "中阵雨", en: "Moderate Showers" },
  82: { icon: "⛈️", label: "暴雨", en: "Violent Showers" },
  85: { icon: "🌨️", label: "阵雪", en: "Snow Showers" },
  95: { icon: "⛈️", label: "雷暴", en: "Thunderstorm" },
  96: { icon: "⛈️", label: "冰雹雷暴", en: "Thunderstorm + Hail" },
};

var getWeatherInfo = function (code) {
  return WEATHER_CODES[code] || { icon: "🌈", label: "未知", en: "Unknown" };
};

var ZODIAC_SIGNS = [
  { name: "白羊座", en: "Aries", symbol: "♈", start: [3, 21], end: [4, 19] },
  { name: "金牛座", en: "Taurus", symbol: "♉", start: [4, 20], end: [5, 20] },
  { name: "双子座", en: "Gemini", symbol: "♊", start: [5, 21], end: [6, 21] },
  { name: "巨蟹座", en: "Cancer", symbol: "♋", start: [6, 22], end: [7, 22] },
  { name: "狮子座", en: "Leo", symbol: "♌", start: [7, 23], end: [8, 22] },
  { name: "处女座", en: "Virgo", symbol: "♍", start: [8, 23], end: [9, 22] },
  { name: "天秤座", en: "Libra", symbol: "♎", start: [9, 23], end: [10, 23] },
  { name: "天蝎座", en: "Scorpio", symbol: "♏", start: [10, 24], end: [11, 22] },
  { name: "射手座", en: "Sagittarius", symbol: "♐", start: [11, 23], end: [12, 21] },
  { name: "摩羯座", en: "Capricorn", symbol: "♑", start: [12, 22], end: [1, 19] },
  { name: "水瓶座", en: "Aquarius", symbol: "♒", start: [1, 20], end: [2, 18] },
  { name: "双鱼座", en: "Pisces", symbol: "♓", start: [2, 19], end: [3, 20] },
];

var FORTUNE_TEXTS = {
  love: {
    cn: ["桃花运旺盛 💕", "感情稳定温馨 🌸", "小心误会发生 💭", "适合表白的一天 💌", "享受独处时光 🌙"],
    en: ["Romance is blooming 💕", "Love life is warm & stable 🌸", "Watch for misunderstandings 💭", "Great day to confess 💌", "Enjoy your alone time 🌙"],
  },
  work: {
    cn: ["灵感爆发！✨", "稳扎稳打 📊", "注意细节 🔍", "合作顺利 🤝", "适合学习新技能 📚"],
    en: ["Inspiration overflow! ✨", "Steady progress 📊", "Mind the details 🔍", "Great teamwork 🤝", "Good day to learn new skills 📚"],
  },
  luck: ["★★★★★", "★★★★☆", "★★★☆☆", "★★★★☆", "★★★★★"],
  color: {
    cn: ["珊瑚粉", "雾霾蓝", "鼠尾草绿", "奶油白", "薰衣草紫", "焦糖棕", "天空蓝", "柿子橙"],
    en: ["Coral Pink", "Dusty Blue", "Sage Green", "Cream White", "Lavender", "Caramel Brown", "Sky Blue", "Persimmon Orange"],
  },
};

var POPULAR_CITIES = [
  { cn: "东京", en: "Tokyo", lat: 35.6762, lon: 139.6503, tz: "Asia/Tokyo" },
  { cn: "北京", en: "Beijing", lat: 39.9042, lon: 116.4074, tz: "Asia/Shanghai" },
  { cn: "上海", en: "Shanghai", lat: 31.2304, lon: 121.4737, tz: "Asia/Shanghai" },
  { cn: "首尔", en: "Seoul", lat: 37.5665, lon: 126.978, tz: "Asia/Seoul" },
  { cn: "纽约", en: "New York", lat: 40.7128, lon: -74.006, tz: "America/New_York" },
  { cn: "伦敦", en: "London", lat: 51.5074, lon: -0.1278, tz: "Europe/London" },
  { cn: "巴黎", en: "Paris", lat: 48.8566, lon: 2.3522, tz: "Europe/Paris" },
  { cn: "悉尼", en: "Sydney", lat: -33.8688, lon: 151.2093, tz: "Australia/Sydney" },
  { cn: "慕尼黑", en: "Munich", lat: 48.1351, lon: 11.582, tz: "Europe/Berlin" },
  { cn: "斯德哥尔摩", en: "Stockholm", lat: 59.3293, lon: 18.0686, tz: "Europe/Stockholm" },
  { cn: "新加坡", en: "Singapore", lat: 1.3521, lon: 103.8198, tz: "Asia/Singapore" },
  { cn: "迪拜", en: "Dubai", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai" },
];

var RAINY_CODES = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96];
var SNOWY_CODES = [71, 73, 75, 85];

var seededRandom = function (seed) {
  var s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

var getZodiac = function (month, day) {
  for (var i = 0; i < ZODIAC_SIGNS.length; i++) {
    var z = ZODIAC_SIGNS[i];
    if (z.start[0] === z.end[0]) {
      if (month === z.start[0] && day >= z.start[1] && day <= z.end[1]) return z;
    } else if (z.name === "摩羯座") {
      if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return z;
    } else {
      if ((month === z.start[0] && day >= z.start[1]) || (month === z.end[0] && day <= z.end[1])) return z;
    }
  }
  return ZODIAC_SIGNS[0];
};

var generateFortune = function (zodiacIndex, dateStr, lang) {
  lang = lang || "cn";
  var seed = dateStr.split("-").join("") * 1 + zodiacIndex * 137;
  var rng = seededRandom(seed);
  var pick = function (arr) { return arr[Math.floor(rng() * arr.length)]; };
  return {
    love: pick(FORTUNE_TEXTS.love[lang]),
    work: pick(FORTUNE_TEXTS.work[lang]),
    luck: pick(FORTUNE_TEXTS.luck),
    color: pick(FORTUNE_TEXTS.color[lang]),
    overall: Math.floor(rng() * 30 + 70),
  };
};

var getOutfitRecommendation = function (temp, weatherCode, isRainy, lang) {
  lang = lang || "cn";
  var outfits = [];
  if (temp >= 30) {
    outfits.push(
      { top: { cn: "轻薄吊带", en: "Tank Top" }, bottom: { cn: "高腰短裤", en: "High-waist Shorts" }, shoes: { cn: "凉鞋", en: "Sandals" }, acc: { cn: "墨镜 + 防晒帽", en: "Sunglasses + Sun Hat" }, style: { cn: "清凉度假风 🏖️", en: "Cool Vacation 🏖️" }, colors: ["#FFE4C4", "#87CEEB", "#FFFFFF"] },
      { top: { cn: "亚麻衬衫", en: "Linen Shirt" }, bottom: { cn: "阔腿裤", en: "Wide-leg Pants" }, shoes: { cn: "帆布鞋", en: "Canvas Shoes" }, acc: { cn: "编织包", en: "Woven Bag" }, style: { cn: "日系清爽风 🌿", en: "Japanese Fresh 🌿" }, colors: ["#F5F5DC", "#D2B48C", "#8FBC8F"] },
      { top: { cn: "oversize T恤", en: "Oversized Tee" }, bottom: { cn: "运动短裤", en: "Sport Shorts" }, shoes: { cn: "运动鞋", en: "Sneakers" }, acc: { cn: "棒球帽", en: "Baseball Cap" }, style: { cn: "街头休闲风 🛹", en: "Street Casual 🛹" }, colors: ["#2F2F2F", "#FFFFFF", "#FF6B6B"] }
    );
  } else if (temp >= 20) {
    outfits.push(
      { top: { cn: "薄款针织衫", en: "Light Knit Sweater" }, bottom: { cn: "直筒牛仔裤", en: "Straight Jeans" }, shoes: { cn: "乐福鞋", en: "Loafers" }, acc: { cn: "丝巾", en: "Silk Scarf" }, style: { cn: "法式优雅风 🥐", en: "French Elegance 🥐" }, colors: ["#E8D5B7", "#4169E1", "#FAEBD7"] },
      { top: { cn: "条纹T恤", en: "Striped Tee" }, bottom: { cn: "卡其裤", en: "Khaki Pants" }, shoes: { cn: "白色运动鞋", en: "White Sneakers" }, acc: { cn: "帆布包", en: "Canvas Bag" }, style: { cn: "学院风 📖", en: "Preppy Style 📖" }, colors: ["#FFFFFF", "#000080", "#C4A882"] },
      { top: { cn: "polo衫", en: "Polo Shirt" }, bottom: { cn: "九分裤", en: "Cropped Pants" }, shoes: { cn: "小白鞋", en: "White Shoes" }, acc: { cn: "手表", en: "Watch" }, style: { cn: "简约通勤风 💼", en: "Minimal Commute 💼" }, colors: ["#F0F0F0", "#2C3E50", "#BDC3C7"] }
    );
  } else if (temp >= 10) {
    outfits.push(
      { top: { cn: "高领毛衣", en: "Turtleneck Sweater" }, bottom: { cn: "毛呢阔腿裤", en: "Wool Wide-leg Pants" }, shoes: { cn: "切尔西靴", en: "Chelsea Boots" }, acc: { cn: "贝雷帽", en: "Beret" }, style: { cn: "文艺复古风 🎨", en: "Vintage Artsy 🎨" }, colors: ["#8B4513", "#F5DEB3", "#556B2F"] },
      { top: { cn: "卫衣 + 牛仔外套", en: "Hoodie + Denim Jacket" }, bottom: { cn: "直筒裤", en: "Straight Pants" }, shoes: { cn: "马丁靴", en: "Doc Martens" }, acc: { cn: "斜挎包", en: "Crossbody Bag" }, style: { cn: "休闲层次风 🍂", en: "Casual Layered 🍂" }, colors: ["#4682B4", "#696969", "#DEB887"] },
      { top: { cn: "衬衫 + 薄款西装", en: "Shirt + Light Blazer" }, bottom: { cn: "西装裤", en: "Dress Pants" }, shoes: { cn: "乐福鞋", en: "Loafers" }, acc: { cn: "胸针", en: "Brooch" }, style: { cn: "知性风 🌹", en: "Smart Casual 🌹" }, colors: ["#F5F5F5", "#333333", "#C0A080"] }
    );
  } else if (temp >= 0) {
    outfits.push(
      { top: { cn: "羊绒大衣 + 高领", en: "Cashmere Coat + Turtleneck" }, bottom: { cn: "加绒裤", en: "Fleece-lined Pants" }, shoes: { cn: "短靴", en: "Ankle Boots" }, acc: { cn: "羊毛围巾", en: "Wool Scarf" }, style: { cn: "温暖优雅风 🧣", en: "Warm Elegance 🧣" }, colors: ["#D2B48C", "#F5F5DC", "#8B7355"] },
      { top: { cn: "羽绒服 + 卫衣", en: "Puffer Jacket + Hoodie" }, bottom: { cn: "加厚牛仔裤", en: "Thick Jeans" }, shoes: { cn: "雪地靴", en: "Snow Boots" }, acc: { cn: "毛线帽 + 手套", en: "Beanie + Gloves" }, style: { cn: "保暖可爱风 ⛄", en: "Cozy Cute ⛄" }, colors: ["#FFB6C1", "#FFFFFF", "#DDA0DD"] },
      { top: { cn: "皮衣 + 厚毛衣", en: "Leather Jacket + Thick Sweater" }, bottom: { cn: "黑色直筒裤", en: "Black Straight Pants" }, shoes: { cn: "厚底靴", en: "Platform Boots" }, acc: { cn: "墨镜", en: "Sunglasses" }, style: { cn: "酷帅街头风 🖤", en: "Cool Street 🖤" }, colors: ["#1A1A1A", "#696969", "#B22222"] }
    );
  } else {
    outfits.push(
      { top: { cn: "长款羽绒服", en: "Long Puffer Coat" }, bottom: { cn: "加绒加厚裤", en: "Heavy Fleece Pants" }, shoes: { cn: "防滑雪地靴", en: "Non-slip Snow Boots" }, acc: { cn: "全套保暖配件", en: "Full Winter Accessories" }, style: { cn: "极寒生存风 🏔️", en: "Extreme Cold 🏔️" }, colors: ["#2F4F4F", "#DCDCDC", "#B0C4DE"] },
      { top: { cn: "毛皮大衣 + 羊毛内搭", en: "Fur Coat + Wool Layer" }, bottom: { cn: "羊毛裤", en: "Wool Pants" }, shoes: { cn: "长靴", en: "Tall Boots" }, acc: { cn: "耳罩 + 暖手宝", en: "Earmuffs + Hand Warmer" }, style: { cn: "冬日贵族风 👑", en: "Winter Royalty 👑" }, colors: ["#8B0000", "#F5F5DC", "#FFD700"] }
    );
  }
  if (isRainy) {
    outfits.forEach(function (o) {
      o.acc = { cn: o.acc.cn + " + 雨伞☂️", en: o.acc.en + " + Umbrella ☂️" };
      o.shoes = { cn: "防水靴 / 雨鞋", en: "Waterproof Boots" };
    });
  }
  return outfits.map(function (o) {
    return { top: o.top[lang], bottom: o.bottom[lang], shoes: o.shoes[lang], acc: o.acc[lang], style: o.style[lang], colors: o.colors };
  });
};
