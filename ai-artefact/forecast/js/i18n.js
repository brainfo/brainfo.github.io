// i18n.js -- lightweight i18n for Daily Forecast
// Stores language preference in localStorage; provides translation helper.

var LANG_KEY = "dailyforecast_lang";

var getLang = function () {
  try { return localStorage.getItem(LANG_KEY) || "cn"; } catch (e) { return "cn"; }
};

var saveLang = function (lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { }
};

var EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

var STRINGS = {
  tabWeather:     { cn: "天气",    en: "Weather" },
  tabFortune:     { cn: "运势",    en: "Fortune" },
  tabOutfit:      { cn: "穿搭",    en: "Outfit" },
  loading:        { cn: "加载天气数据中...", en: "Loading weather data..." },
  selectCity:     { cn: "选择城市", en: "Select City" },
  useLocation:    { cn: "📍 使用当前位置", en: "📍 Use My Location" },
  locating:       { cn: "⏳ 定位中...", en: "⏳ Locating..." },
  myLocation:     { cn: "📍 当前位置", en: "📍 My Location" },
  setBirthday:    { cn: "设定你的生日", en: "Set Your Birthday" },
  placeholderLat: { cn: "纬度 Lat", en: "Latitude" },
  placeholderLon: { cn: "经度 Lon", en: "Longitude" },
  overallFortune: { cn: "今日综合运势", en: "Today's Fortune" },
  loveFortune:    { cn: "💕 恋爱运", en: "💕 Love" },
  workFortune:    { cn: "💼 事业运", en: "💼 Career" },
  luckFortune:    { cn: "⭐ 幸运指数", en: "⭐ Luck" },
  colorFortune:   { cn: "🎨 幸运色", en: "🎨 Lucky Color" },
  todayWeather:   { cn: "今日天气", en: "Today's Weather" },
  feelsLike:      { cn: "体感", en: "Feels" },
  hourly:         { cn: "逐时预报", en: "Hourly" },
  daily7:         { cn: "7日预报", en: "7-Day Forecast" },
  today:          { cn: "今天", en: "Today" },
  tipRain:        { cn: "☔ 今天有雨，记得带伞！", en: "☔ Rain today, bring an umbrella!" },
  tipHot:         { cn: "🔥 高温注意防晒！", en: "🔥 Hot! Don't forget sunscreen!" },
  tipCold:        { cn: "🧊 极寒天气，注意保暖！", en: "🧊 Freezing! Bundle up!" },
  tipDefault:     { cn: "根据天气为你推荐穿搭 ✨", en: "Outfit picks based on today's weather ✨" },
  outfitTop:      { cn: "上装", en: "Top" },
  outfitBottom:   { cn: "下装", en: "Bottom" },
  outfitShoes:    { cn: "鞋子", en: "Shoes" },
  outfitAcc:      { cn: "配件", en: "Acc." },
  footer:         { cn: "Daily Forecast · 天气数据来自 Open-Meteo", en: "Daily Forecast · Weather data by Open-Meteo" },
};

var t = function (key, lang) {
  var entry = STRINGS[key];
  if (!entry) return key;
  return entry[lang] || entry.cn || key;
};
