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
  love: ["桃花运旺盛 💕", "感情稳定温馨 🌸", "小心误会发生 💭", "适合表白的一天 💌", "享受独处时光 🌙"],
  work: ["灵感爆发！✨", "稳扎稳打 📊", "注意细节 🔍", "合作顺利 🤝", "适合学习新技能 📚"],
  luck: ["★★★★★", "★★★★☆", "★★★☆☆", "★★★★☆", "★★★★★"],
  color: ["珊瑚粉", "雾霾蓝", "鼠尾草绿", "奶油白", "薰衣草紫", "焦糖棕", "天空蓝", "柿子橙"],
};

var POPULAR_CITIES = [
  { name: "东京 Tokyo", lat: 35.6762, lon: 139.6503, tz: "Asia/Tokyo" },
  { name: "北京 Beijing", lat: 39.9042, lon: 116.4074, tz: "Asia/Shanghai" },
  { name: "上海 Shanghai", lat: 31.2304, lon: 121.4737, tz: "Asia/Shanghai" },
  { name: "首尔 Seoul", lat: 37.5665, lon: 126.978, tz: "Asia/Seoul" },
  { name: "纽约 New York", lat: 40.7128, lon: -74.006, tz: "America/New_York" },
  { name: "伦敦 London", lat: 51.5074, lon: -0.1278, tz: "Europe/London" },
  { name: "巴黎 Paris", lat: 48.8566, lon: 2.3522, tz: "Europe/Paris" },
  { name: "悉尼 Sydney", lat: -33.8688, lon: 151.2093, tz: "Australia/Sydney" },
  { name: "慕尼黑 Munich", lat: 48.1351, lon: 11.582, tz: "Europe/Berlin" },
  { name: "斯德哥尔摩 Stockholm", lat: 59.3293, lon: 18.0686, tz: "Europe/Stockholm" },
  { name: "新加坡 Singapore", lat: 1.3521, lon: 103.8198, tz: "Asia/Singapore" },
  { name: "迪拜 Dubai", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai" },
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

var generateFortune = function (zodiacIndex, dateStr) {
  var seed = dateStr.split("-").join("") * 1 + zodiacIndex * 137;
  var rng = seededRandom(seed);
  var pick = function (arr) { return arr[Math.floor(rng() * arr.length)]; };
  return {
    love: pick(FORTUNE_TEXTS.love),
    work: pick(FORTUNE_TEXTS.work),
    luck: pick(FORTUNE_TEXTS.luck),
    color: pick(FORTUNE_TEXTS.color),
    overall: Math.floor(rng() * 30 + 70),
  };
};

var getOutfitRecommendation = function (temp, weatherCode, isRainy) {
  var outfits = [];
  if (temp >= 30) {
    outfits.push(
      { top: "轻薄吊带 / Tank Top", bottom: "高腰短裤", shoes: "凉鞋 / Sandals", acc: "墨镜 + 防晒帽", style: "清凉度假风 🏖️", colors: ["#FFE4C4", "#87CEEB", "#FFFFFF"] },
      { top: "亚麻衬衫 / Linen Shirt", bottom: "阔腿裤", shoes: "帆布鞋", acc: "编织包", style: "日系清爽风 🌿", colors: ["#F5F5DC", "#D2B48C", "#8FBC8F"] },
      { top: "oversize T恤", bottom: "运动短裤", shoes: "运动鞋", acc: "棒球帽", style: "街头休闲风 🛹", colors: ["#2F2F2F", "#FFFFFF", "#FF6B6B"] }
    );
  } else if (temp >= 20) {
    outfits.push(
      { top: "薄款针织衫", bottom: "直筒牛仔裤", shoes: "乐福鞋 / Loafers", acc: "丝巾", style: "法式优雅风 🥐", colors: ["#E8D5B7", "#4169E1", "#FAEBD7"] },
      { top: "条纹T恤", bottom: "卡其裤", shoes: "白色运动鞋", acc: "帆布包", style: "学院风 📖", colors: ["#FFFFFF", "#000080", "#C4A882"] },
      { top: "polo衫", bottom: "九分裤", shoes: "小白鞋", acc: "手表", style: "简约通勤风 💼", colors: ["#F0F0F0", "#2C3E50", "#BDC3C7"] }
    );
  } else if (temp >= 10) {
    outfits.push(
      { top: "高领毛衣", bottom: "毛呢阔腿裤", shoes: "切尔西靴", acc: "贝雷帽", style: "文艺复古风 🎨", colors: ["#8B4513", "#F5DEB3", "#556B2F"] },
      { top: "卫衣 + 牛仔外套", bottom: "直筒裤", shoes: "马丁靴", acc: "斜挎包", style: "休闲层次风 🍂", colors: ["#4682B4", "#696969", "#DEB887"] },
      { top: "衬衫 + 薄款西装", bottom: "西装裤", shoes: "乐福鞋", acc: "胸针", style: "知性风 🌹", colors: ["#F5F5F5", "#333333", "#C0A080"] }
    );
  } else if (temp >= 0) {
    outfits.push(
      { top: "羊绒大衣 + 高领", bottom: "加绒裤", shoes: "短靴", acc: "羊毛围巾", style: "温暖优雅风 🧣", colors: ["#D2B48C", "#F5F5DC", "#8B7355"] },
      { top: "羽绒服 + 卫衣", bottom: "加厚牛仔裤", shoes: "雪地靴", acc: "毛线帽 + 手套", style: "保暖可爱风 ⛄", colors: ["#FFB6C1", "#FFFFFF", "#DDA0DD"] },
      { top: "皮衣 + 厚毛衣", bottom: "黑色直筒裤", shoes: "厚底靴", acc: "墨镜", style: "酷帅街头风 🖤", colors: ["#1A1A1A", "#696969", "#B22222"] }
    );
  } else {
    outfits.push(
      { top: "长款羽绒服", bottom: "加绒加厚裤", shoes: "防滑雪地靴", acc: "全套保暖配件", style: "极寒生存风 🏔️", colors: ["#2F4F4F", "#DCDCDC", "#B0C4DE"] },
      { top: "毛皮大衣 + 羊毛内搭", bottom: "羊毛裤", shoes: "长靴", acc: "耳罩 + 暖手宝", style: "冬日贵族风 👑", colors: ["#8B0000", "#F5F5DC", "#FFD700"] }
    );
  }
  if (isRainy) {
    outfits.forEach(function (o) {
      o.acc += " + 雨伞☂️";
      o.shoes = "防水靴 / 雨鞋";
    });
  }
  return outfits;
};
