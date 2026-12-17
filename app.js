/**
 * SafeTour BD - Core Application Logic (app.js)
 * Modules:
 * 1. Smart Location Search (Debounce), Hotspots, GPS Geolocation & Recent History
 * 2. Real-Time Weather Dashboard & Dynamic Ambient Theme
 * 3. Smart Travel Advisor (BD Customized Safety & Suitability Engine)
 * 4. Interactive Packing Checklist, Progress Tracker, One-Click Copy & PDF Export
 * 5. Photographer's Guide (Sunrise, Sunset, Daylight Duration & Golden Hour Windows)
 * 6. Saved Destinations Watchlist & Enhanced Two-City Comparison Mode
 *    - Trip Duration Selector (1, 2, 3, 5, 7 Days Multi-Day Forecast Analysis)
 *    - Haversine Distance & Estimated Travel Time from User GPS / Default Dhaka
 *    - Top Sightseeing Attractions per Destination
 *    - Photography Rating Engine (Cloud Cover, Visibility & Golden Hour Analysis)
 * 7. Visual Forecast (Chart.js 24-Hour Trend & 7-Day Forecast Cards)
 */

// ==================== STATE MANAGEMENT ====================
const STORAGE_KEYS = {
  RECENT: "safetour_bd_recent_v1",
  WATCHLIST: "safetour_bd_watchlist_v1",
  CHECKLIST: "safetour_bd_checklist_v1",
  UNIT: "safetour_bd_unit_v1"
};

const DEFAULT_DHAKA_ORIGIN = {
  lat: 23.8103,
  lon: 90.4125,
  labelBn: "ঢাকা (ডিফল্ট)",
  isGps: false
};

const state = {
  airQualityData: null,
  currentLocation: BD_LOCATIONS.find((loc) => loc.id === "sajek-valley") || BD_LOCATIONS[0],
  userOrigin: { ...DEFAULT_DHAKA_ORIGIN },
  weatherData: null,
  unit: localStorage.getItem(STORAGE_KEYS.UNIT) || "C", // "C" or "F"
  recentSearches: JSON.parse(localStorage.getItem(STORAGE_KEYS.RECENT) || "[]"),
  watchlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WATCHLIST) || "[]"),
  checklistState: JSON.parse(localStorage.getItem(STORAGE_KEYS.CHECKLIST) || "{}"),
  hourlyChart: null,
  debounceTimer: null
};

// ==================== DOM ELEMENTS ====================
const dom = {
  // Header Controls
  btnCelsius: document.getElementById("btnCelsius"),
  btnFahrenheit: document.getElementById("btnFahrenheit"),
  openCompareModalBtn: document.getElementById("openCompareModalBtn"),
  gpsBtn: document.getElementById("gpsBtn"),
  
  // Group Invite & SOS Network DOM Elements
  copyGroupInviteBtn: document.getElementById("copyGroupInviteBtn"),
  groupInviteBtnText: document.getElementById("groupInviteBtnText"),
  sosNetworkText: document.getElementById("sosNetworkText"),
  sosNetworkNote: document.getElementById("sosNetworkNote"),
  sosTouristPoliceNumber: document.getElementById("sosTouristPoliceNumber"),
  sosTouristPoliceZone: document.getElementById("sosTouristPoliceZone"),
  sosLocalEmergencyNumber: document.getElementById("sosLocalEmergencyNumber"),
  sosLocalEmergencyNote: document.getElementById("sosLocalEmergencyNote"),

  // Module 1: Search, Hotspots & History
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  searchDropdown: document.getElementById("searchDropdown"),
  hotspotsContainer: document.getElementById("hotspotsContainer"),
  recentHistoryWrapper: document.getElementById("recentHistoryWrapper"),
  recentHistoryList: document.getElementById("recentHistoryList"),
  clearHistoryBtn: document.getElementById("clearHistoryBtn"),

  // Module 6A: Watchlist
  watchlistSection: document.getElementById("watchlistSection"),
  watchlistContainer: document.getElementById("watchlistContainer"),
  toggleWatchlistBtn: document.getElementById("toggleWatchlistBtn"),
  watchlistStarIcon: document.getElementById("watchlistStarIcon"),
  watchlistBtnText: document.getElementById("watchlistBtnText"),

  // Status Banners & Main Dashboard
  loadingBanner: document.getElementById("loadingBanner"),
  errorBanner: document.getElementById("errorBanner"),
  errorMessage: document.getElementById("errorMessage"),
  retryBtn: document.getElementById("retryBtn"),
  dashboardContent: document.getElementById("dashboardContent"),

  // Module 2: Live Weather
  regionBadge: document.getElementById("regionBadge"),
  divisionBadge: document.getElementById("divisionBadge"),
  locationName: document.getElementById("locationName"),
  locationSub: document.getElementById("locationSub"),
  weatherIconBox: document.getElementById("weatherIconBox"),
  currentTemp: document.getElementById("currentTemp"),
  tempUnitSymbol: document.getElementById("tempUnitSymbol"),
  weatherConditionText: document.getElementById("weatherConditionText"),
  feelsLikeTemp: document.getElementById("feelsLikeTemp"),
  rainProbSummary: document.getElementById("rainProbSummary"),
  humidityValue: document.getElementById("humidityValue"),
  windSpeedValue: document.getElementById("windSpeedValue"),
  uvIndexValue: document.getElementById("uvIndexValue"),
  precipitationValue: document.getElementById("precipitationValue"),
  
  bestDayBadge: document.getElementById("bestDayBadge"),
  bestDayText: document.getElementById("bestDayText"),
  aqiMetricCard: document.getElementById("aqiMetricCard"),
  aqiValue: document.getElementById("aqiValue"),
  aqiStatusText: document.getElementById("aqiStatusText"),
  cloudSeaBox: document.getElementById("cloudSeaBox"),
  cloudSeaPercent: document.getElementById("cloudSeaPercent"),
  cloudSeaBar: document.getElementById("cloudSeaBar"),
  cloudSeaDesc: document.getElementById("cloudSeaDesc"),

  // Module 3: Smart Travel Advisor
  suitabilityVerdict: document.getElementById("suitabilityVerdict"),
  suitabilitySubtext: document.getElementById("suitabilitySubtext"),
  travelScoreNumber: document.getElementById("travelScoreNumber"),
  regionalAlertBox: document.getElementById("regionalAlertBox"),
  regionalAlertIcon: document.getElementById("regionalAlertIcon"),
  regionalAlertTitle: document.getElementById("regionalAlertTitle"),
  regionalAlertDesc: document.getElementById("regionalAlertDesc"),
  outfitAdviceText: document.getElementById("outfitAdviceText"),

  // Module 4: Packing Checklist & Export
  copyChecklistBtn: document.getElementById("copyChecklistBtn"),
  copyBtnText: document.getElementById("copyBtnText"),
  exportPdfBtn: document.getElementById("exportPdfBtn"),
  packingProgressText: document.getElementById("packingProgressText"),
  packingProgressBar: document.getElementById("packingProgressBar"),
  addPackingForm: document.getElementById("addPackingForm"),
  customPackingInput: document.getElementById("customPackingInput"),
  packingChecklistContainer: document.getElementById("packingChecklistContainer"),
  printDate: document.getElementById("printDate"),

  // Module 5: Photographer's Guide
  morningGoldenHour: document.getElementById("morningGoldenHour"),
  eveningGoldenHour: document.getElementById("eveningGoldenHour"),
  sunriseTime: document.getElementById("sunriseTime"),
  sunsetTime: document.getElementById("sunsetTime"),
  daylightDuration: document.getElementById("daylightDuration"),
  
  eveningBlueHour: document.getElementById("eveningBlueHour"),
  goldenCountdownBadge: document.getElementById("goldenCountdownBadge"),
  goldenCountdownLabel: document.getElementById("goldenCountdownLabel"),
  goldenCountdownValue: document.getElementById("goldenCountdownValue"),
  sunDirectionTip: document.getElementById("sunDirectionTip"),
  proCameraTipText: document.getElementById("proCameraTipText"),
  

  // Module 7: Visual Forecast
  hourlyTempChart: document.getElementById("hourlyTempChart"),
  sevenDayForecastContainer: document.getElementById("sevenDayForecastContainer"),

  // Module 6B: Enhanced Compare Modal
  compareModal: document.getElementById("compareModal"),
  closeCompareModalBtn: document.getElementById("closeCompareModalBtn"),
  compareUserOriginLabel: document.getElementById("compareUserOriginLabel"),
  refreshCompareGpsBtn: document.getElementById("refreshCompareGpsBtn"),
  compareCityA: document.getElementById("compareCityA"),
  compareCityB: document.getElementById("compareCityB"),
  compareDurationSelect: document.getElementById("compareDurationSelect"),
  runComparisonBtn: document.getElementById("runComparisonBtn"),
  comparisonResultContainer: document.getElementById("comparisonResultContainer"),
  compareDurationBadge: document.getElementById("compareDurationBadge"),
  compareWinnerTitle: document.getElementById("compareWinnerTitle"),
  compareWinnerReason: document.getElementById("compareWinnerReason"),
  comparePhotoVerdictPill: document.getElementById("comparePhotoVerdictPill"),
  comparePhotoVerdictText: document.getElementById("comparePhotoVerdictText"),
  compareCardsGrid: document.getElementById("compareCardsGrid")
};

// ==================== HELPER & UTILITY FUNCTIONS ====================
function formatTemp(tempCelsius) {
  if (tempCelsius === null || tempCelsius === undefined || Number.isNaN(tempCelsius)) return "--";
  const val = state.unit === "F" ? (tempCelsius * 9) / 5 + 32 : tempCelsius;
  return Math.round(val);
}

function toBanglaDigits(str) {
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(str).replace(/\d/g, (d) => bnDigits[Number(d)]);
}

function formatTime12Hour(isoString) {
  if (!isoString) return "--:--";
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

function addMinutesToIso(isoString, minutesToAdd) {
  const date = new Date(isoString);
  date.setMinutes(date.getMinutes() + minutesToAdd);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

function getWeatherMeta(weatherCode, isDay = 1) {
  if (weatherCode === 0) {
    return {
      textBn: isDay ? "পরিষ্কার রৌদ্রোজ্জ্বল আকাশ" : "পরিষ্কার রাতের আকাশ",
      icon: isDay ? "fa-solid fa-sun text-amber-300" : "fa-solid fa-moon text-indigo-200",
      theme: isDay ? "theme-sunny-day" : "theme-clear-night",
      category: "clear"
    };
  }
  if ([1, 2, 3].includes(weatherCode)) {
    return {
      textBn: weatherCode === 1 ? "প্রধানত পরিষ্কার" : weatherCode === 2 ? "আংশিক মেঘলা আকাশ" : "মেঘাচ্ছন্ন আকাশ",
      icon: isDay ? "fa-solid fa-cloud-sun text-amber-200" : "fa-solid fa-cloud-moon text-sky-200",
      theme: isDay ? "theme-cloudy-day" : "theme-clear-night",
      category: "cloudy"
    };
  }
  if ([45, 48].includes(weatherCode)) {
    return {
      textBn: "কুয়াশাচ্ছন্ন আবহাওয়া",
      icon: "fa-solid fa-smog text-slate-200",
      theme: "theme-cloudy-day",
      category: "fog"
    };
  }
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(weatherCode)) {
    const isHeavy = [65, 82].includes(weatherCode);
    return {
      textBn: isHeavy ? "ভারী বৃষ্টিপাত" : "হালকা থেকে মাঝারি বৃষ্টি",
      icon: "fa-solid fa-cloud-showers-heavy text-sky-300",
      theme: "theme-rainy",
      category: "rain"
    };
  }
  if ([95, 96, 99].includes(weatherCode)) {
    return {
      textBn: "বজ্রসহ ঝড়ো বৃষ্টি",
      icon: "fa-solid fa-cloud-bolt text-amber-300",
      theme: "theme-storm",
      category: "storm"
    };
  }
  return {
    textBn: "স্বাভাবিক আবহাওয়া",
    icon: "fa-solid fa-cloud-sun text-amber-300",
    theme: isDay ? "theme-sunny-day" : "theme-clear-night",
    category: "cloudy"
  };
}

function getBengaliDayName(isoDate, index) {
  if (index === 0) return "আজ";
  if (index === 1) return "আগামীকাল";
  const days = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  const date = new Date(isoDate);
  return days[date.getDay()];
}

/**
 * Haversine Formula: Calculate straight-line distance in km between two coordinates
 */
function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Estimate road distance & travel time in Bangladesh context
 */
function estimateRoadTravel(straightKm, regionType) {
  // Road winding factor in Bangladesh (plains ~1.28x, hills/coastal ~1.42x)
  const factor = regionType === "hill" || regionType === "coastal" ? 1.42 : 1.28;
  const roadKm = Math.max(5, Math.round(straightKm * factor));

  // Average highway/regional speed (km/h)
  const avgSpeed = regionType === "hill" ? 38 : 48;
  const totalHours = roadKm / avgSpeed;
  const hrs = Math.floor(totalHours);
  const mins = Math.round((totalHours - hrs) * 60);

  let durationBn = "";
  if (hrs === 0) {
    durationBn = `প্রায় ${toBanglaDigits(mins)} মিনিট`;
  } else if (mins === 0) {
    durationBn = `প্রায় ${toBanglaDigits(hrs)} ঘণ্টা`;
  } else {
    durationBn = `প্রায় ${toBanglaDigits(hrs)} ঘণ্টা ${toBanglaDigits(mins)} মি.`;
  }

  return { roadKm, durationBn };
}

// ==================== API INTEGRATION (OPEN-METEO) ====================
async function fetchWeatherForCoords(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code,cloud_cover,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FDhaka&forecast_days=7`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API Error: ${response.status}`);
  }
  return await response.json();
}

// ==================== NEW: REAL-TIME AIR QUALITY (AQI) API ====================
async function fetchAirQualityForCoords(lat, lon) {
  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi&timezone=Asia%2FDhaka`;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    return await response.json();
  } catch (err) {
    console.warn("AQI API fetch failed:", err);
    return null;
  }
}

function getAqiEvaluation(usAqi) {
  if (usAqi === null || usAqi === undefined || Number.isNaN(usAqi)) {
    return {
      valueText: "--",
      statusText: "তথ্য নেই",
      colorClass: "text-white",
      cardBorder: "border-white/15",
      isHazardous: false
    };
  }
  const aqi = Math.round(usAqi);
  if (aqi > 150) {
    return {
      valueText: `${toBanglaDigits(aqi)} (অস্বাস্থ্যকর)`,
      statusText: "⚠️ ধুলাবালি বেশি, মাস্ক ব্যবহার করুন",
      colorClass: "text-rose-300",
      cardBorder: "border-rose-400/60 bg-rose-500/20",
      isHazardous: true
    };
  }
  if (aqi > 100) {
    return {
      valueText: `${toBanglaDigits(aqi)} (মাঝারি দূষণ)`,
      statusText: "সংবেদনশীলদের জন্য মাস্ক ভালো",
      colorClass: "text-amber-300",
      cardBorder: "border-amber-400/40",
      isHazardous: false
    };
  }
  if (aqi > 50) {
    return {
      valueText: `${toBanglaDigits(aqi)} (সহনীয়)`,
      statusText: "স্বাভাবিক বায়ুপ্রবাহ",
      colorClass: "text-sky-200",
      cardBorder: "border-white/15",
      isHazardous: false
    };
  }
  return {
    valueText: `${toBanglaDigits(aqi)} (নির্মল)`,
    statusText: "বিশুদ্ধ ও সতেজ বাতাস",
    colorClass: "text-emerald-300",
    cardBorder: "border-emerald-400/35",
    isHazardous: false
  };
}

// ==================== NEW: CLOUD-SEA PREDICTOR (পাহাড়ি অঞ্চলে মেঘ দেখার সম্ভাবনা) ====================
function evaluateCloudSeaProbability(location, weatherData) {
  // শুধুমাত্র পাহাড়ি অঞ্চলগুলোর (সাজেক, বান্দরবান, রাঙ্গামাটি, খাগড়াছড়ি, সিলেট/মৌলভীবাজার) জন্য প্রযোজ্য
  if (location.regionType !== "hill") {
    return { isApplicable: false };
  }

  const current = weatherData.current;
  const hourly = weatherData.hourly;

  // সকাল ৬টা থেকে ৮টার আর্দ্রতা ও বাতাসের গতি খুঁজে বের করা (না পেলে বর্তমান ডেটা)
  let morningHumidity = current.relative_humidity_2m;
  let morningWind = current.wind_speed_10m;
  let morningTemp = current.temperature_2m;

  const morningIdx = hourly.time.findIndex((t) => t.endsWith("T06:00") || t.endsWith("T07:00"));
  if (morningIdx !== -1) {
    morningHumidity = hourly.relative_humidity_2m?.[morningIdx] ?? morningHumidity;
    morningWind = hourly.wind_speed_10m?.[morningIdx] ?? morningWind;
    morningTemp = hourly.temperature_2m?.[morningIdx] ?? morningTemp;
  }

  let prob = 35; // বেস সম্ভাবনা

  // শর্ত ১: সকালের আর্দ্রতা > 80% হলে মেঘ জমার সম্ভাবনা অনেক বেশি
  if (morningHumidity >= 90) prob += 35;
  else if (morningHumidity > 80) prob += 25;
  else if (morningHumidity >= 70) prob += 10;
  else prob -= 15;

  // শর্ত ২: কম বাতাসের গতি (< 10 km/h) হলে মেঘ উপত্যকায় স্থির থাকে
  if (morningWind < 6) prob += 25;
  else if (morningWind < 10) prob += 18;
  else if (morningWind <= 15) prob += 5;
  else prob -= 20;

  // শর্ত ৩: সকালের শীতল তাপমাত্রা (<= 21°C) ঘনীভবনে সাহায্য করে
  if (morningTemp <= 19) prob += 8;

  prob = Math.max(10, Math.min(98, Math.round(prob)));

  let desc = "";
  if (prob >= 75) {
    desc = `অসাধারণ সম্ভাবনা! সকালের উচ্চ আর্দ্রতা (${toBanglaDigits(morningHumidity)}%) ও শান্ত বাতাসের (${toBanglaDigits(Math.round(morningWind))} km/h) কারণে ভোরে পাহাড়ের ভাঁজে ঘন মেঘের সমুদ্র দেখা যেতে পারে।`;
  } else if (prob >= 50) {
    desc = `মাঝারি থেকে ভালো সম্ভাবনা (আর্দ্রতা ${toBanglaDigits(morningHumidity)}%, বাতাস ${toBanglaDigits(Math.round(morningWind))} km/h)—ভোর ৬টা থেকে ৭:৩০-এর মধ্যে ভিউপয়েন্টে থাকলে মেঘের দেখা মিলতে পারে।`;
  } else {
    desc = `তুলনামূলক কম সম্ভাবনা—বাতাসের গতি বেশি বা আর্দ্রতা কম থাকায় মেঘ দ্রুত সরে যেতে পারে, তবে পরিষ্কার পাহাড়ি ভিউ পাবেন।`;
  }

  return {
    isApplicable: true,
    probability: prob,
    description: desc
  };
}

// ==================== NEW: BEST DAY TO VISIT (৭ দিনের মধ্যে সেরা দিন) ====================
function findBestDayToVisit(daily) {
  let bestIdx = 0;
  let highestDayScore = -Infinity;
  let bestReason = "";

  for (let i = 0; i < daily.time.length; i++) {
    const maxT = daily.temperature_2m_max[i] ?? 26;
    const minT = daily.temperature_2m_min[i] ?? 18;
    const rainProb = daily.precipitation_probability_max[i] ?? 0;
    const precip = daily.precipitation_sum[i] ?? 0;
    const windMax = daily.wind_speed_10m_max?.[i] ?? 10;
    const wCode = daily.weather_code[i] ?? 0;

    let dayScore = 100;
    dayScore -= rainProb * 0.65;
    dayScore -= precip * 1.2;
    if ([95, 96, 99].includes(wCode)) dayScore -= 35;
    if (windMax > 25) dayScore -= (windMax - 25) * 1.2;
    if (maxT > 34) dayScore -= (maxT - 34) * 3;
    if (minT < 13) dayScore -= (13 - minT) * 2;

    if (dayScore > highestDayScore) {
      highestDayScore = dayScore;
      bestIdx = i;

      const reasons = [];
      if (rainProb <= 15) reasons.push("বৃষ্টির সম্ভাবনা নেই বললেই চলে");
      else if (rainProb <= 30) reasons.push(`খুব কম বৃষ্টির আভাস (${toBanglaDigits(rainProb)}%)`);

      if (maxT >= 20 && maxT <= 30) reasons.push(`মনোরম তাপমাত্রা (${formatTemp(minT)}°-${formatTemp(maxT)}°${state.unit})`);
      else reasons.push(`তাপমাত্রা ${formatTemp(maxT)}°${state.unit}`);

      if (windMax <= 18) reasons.push("শান্ত আবহাওয়া");

      bestReason = reasons.join(", ");
    }
  }

  const dayLabel = getBengaliDayName(daily.time[bestIdx], bestIdx);
  const dateShort = daily.time[bestIdx].slice(5);
  return {
    dayLabel,
    dateShort,
    reason: bestReason || "সবচেয়ে অনুকূল ও নিরাপদ আবহাওয়া"
  };
}


// ==================== MODULE 3: BD SMART TRAVEL & SAFETY ENGINE ====================
// ==================== MODULE 3: BD SMART TRAVEL & SAFETY ENGINE ====================
function evaluateTravelSafety(location, weatherData) {
  const current = weatherData.current;
  const daily = weatherData.daily;

  const temp = current.temperature_2m;
  const humidity = current.relative_humidity_2m;
  const wind = current.wind_speed_10m;
  const cloudCover = current.cloud_cover ?? 25;
  const isDay = current.is_day === 1;
  const precip24h = daily.precipitation_sum[0] || 0;
  const rainProb = daily.precipitation_probability_max[0] || 0;
  const uvMax = daily.uv_index_max[0] || 0;
  const code = current.weather_code;
  const region = location.regionType;

  let score = 10;
  const penalties = [];

  // ১. ঝড় ও বজ্রপাত (Storm / Thunder)
  if ([95, 96, 99].includes(code)) {
    score -= 4.5;
    penalties.push("বজ্রসহ ঝড়ো আবহাওয়া");
  }

  // ২. বৃষ্টি ও বৃষ্টির সম্ভাবনা (Rain)
  if (precip24h >= 35 || rainProb >= 80) {
    score -= 3.5;
    penalties.push("ভারী বৃষ্টির উচ্চ সম্ভাবনা");
  } else if (precip24h >= 12 || rainProb >= 55) {
    score -= 2.0;
    penalties.push("মাঝারি বৃষ্টির সম্ভাবনা");
  } else if (rainProb >= 30) {
    score -= 0.8;
    penalties.push("হালকা বৃষ্টির আভাস");
  }

  // ৩. বাতাসের গতি (Wind)
  if (wind >= 35) {
    score -= 3.0;
    penalties.push("দমকা ও ঝড়ো বাতাস");
  } else if (wind >= 22) {
    score -= 1.5;
    penalties.push("তীব্র বাতাস");
  } else if (wind >= 15) {
    score -= 0.5;
  }

  // ৪. শীত, গরম ও কুয়াশা (Temperature, Winter & Fog)
  if (temp >= 37) {
    score -= 2.5;
    penalties.push("তীব্র তাপপ্রবাহ");
  } else if (temp >= 33) {
    score -= 1.2;
    penalties.push("ভ্যাপসা ও কড়া গরম");
  } else if (temp < 15) {
    score -= 2.0;
    penalties.push("তীব্র শীত ও ঘন কুয়াশা");
  } else if (temp < 18) {
    score -= 1.0;
    penalties.push("শীতল আবহাওয়া");
  }

  // ৫. আর্দ্রতা ও কুয়াশা/দৃশ্যমানতা (Humidity & Fog Visibility)
  const isFoggyRisk = (humidity >= 80 && temp <= 21) || [45, 48].includes(code);
  if (isFoggyRisk) {
    score -= 1.0;
    penalties.push("কুয়াশা ও কম দৃশ্যমানতা");
  } else if (humidity >= 85 && temp > 28) {
    score -= 0.8;
    penalties.push("অতিরিক্ত আর্দ্রতা ও অস্বস্তি");
  }

  // ৬. রোদ ও UV Index (দিনের বেলা)
  if (isDay && uvMax > 6) {
    const uvPenalty = uvMax >= 8 ? 1.2 : 0.7;
    score -= uvPenalty;
    penalties.push(`উচ্চ UV Index (${uvMax})`);
  }

  // ৭. আঞ্চলিক নিরাপত্তা সতর্কতা ও ভ্রমণ টিপস (Regional Safety & Tips)
  let alertLevel = "safe";
  let alertTitle = "আঞ্চলিক নিরাপত্তা পরিস্থিতি স্বাভাবিক";
  let regionalTip = `${location.nameBn}-এ এই মুহূর্তে বড় কোনো প্রাকৃতিক ঝুঁকি নেই।`;

  if (region === "hill") {
    if (precip24h >= 30 || rainProb >= 75 || [65, 82, 95, 96, 99].includes(code)) {
      score -= 1.5;
      alertLevel = "danger";
      alertTitle = "⚠️ পাহাড়ি ভূমিধস ও পিচ্ছিল পথের সতর্কতা";
      regionalTip = "ভারী বৃষ্টির কারণে পাহাড় ধস ও খাড়া রাস্তায় চাঁদের গাড়ি চলাচলে ঝুঁকি রয়েছে—ট্রেকিং এড়িয়ে চলুন।";
    } else if (isFoggyRisk || temp < 17) {
      alertLevel = "warning";
      alertTitle = "🌫️ পাহাড়ি পথে কুয়াশা ও শীতের সতর্কতা";
      regionalTip = "ভোর ও রাতে পাহাড়ি বাঁকে ঘন কুয়াশায় দৃশ্যমানতা কমে যেতে পারে; পাহাড়ি রাস্তায় গাড়ি চালানোয় সতর্ক থাকুন।";
    } else {
      regionalTip = "পাহাড়ি ট্রেইল ও ভিউপয়েন্ট ভ্রমণের জন্য আবহাওয়া অনুকূল, তবে গ্রিপযুক্ত জুতা ব্যবহার করুন।";
    }
  } else if (region === "coastal") {
    if (wind >= 28 || [95, 96, 99].includes(code) || precip24h >= 35) {
      score -= 1.5;
      alertLevel = "danger";
      alertTitle = "🌊 উত্তাল সমুদ্র ও নৌ-ভ্রমণ সতর্কতা";
      regionalTip = `উপকূলে বাতাসের গতি বেশি (${Math.round(wind)} km/h) থাকায় সমুদ্র উত্তাল থাকতে পারে। গভীর পানিতে নামা ও ট্রলার ভ্রমণ এড়িয়ে চলুন।`;
    } else if (isFoggyRisk) {
      alertLevel = "warning";
      alertTitle = "🌫️ উপকূল ও নদীপথে কুয়াশা সতর্কতা";
      regionalTip = "সকাল ও রাতে কুয়াশার কারণে ফেরি বা নৌযান চলাচলে দৃশ্যমানতা কম থাকতে পারে—লাইফ জ্যাকেট সঙ্গে রাখুন।";
    } else {
      regionalTip = "সৈকতে হাঁটা ও সূর্যাস্ত উপভোগের জন্য দারুণ সময়; জোয়ার-ভাটার সময়সূচি মেনে পানিতে নামুন।";
    }
  } else if (region === "forest") {
    if (precip24h >= 25 || [95, 96, 99].includes(code)) {
      score -= 1.0;
      alertLevel = "warning";
      alertTitle = "🌿 বনাঞ্চল ও জলপথ ভ্রমণ সতর্কতা";
      regionalTip = "বৃষ্টির কারণে বনের ট্রেইল কর্দমাক্ত হতে পারে এবং জোঁকের উপদ্রব বাড়তে পারে; গাইড ছাড়া ভেতরে যাবেন না।";
    } else if (isFoggyRisk) {
      alertLevel = "warning";
      alertTitle = "🌫️ সুন্দরবন ও নদীপথে কুয়াশা সতর্কতা";
      regionalTip = `আর্দ্রতা ${humidity}% থাকায় ভোর ও সকালে নদীপথে ঘন কুয়াশায় নৌযান (লঞ্চ/ট্রলার) চলাচলে সতর্কতা অবলম্বন করুন।`;
    } else {
      regionalTip = "বনের ভেতর ও নদীপথে ভ্রমণের সময় নির্ধারিত ট্রেইল ও বন বিভাগের নির্দেশনা মেনে চলুন।";
    }
  } else {
    if (temp >= 36) {
      alertLevel = "warning";
      alertTitle = "☀️ তীব্র গরম ও হিটস্ট্রোক সতর্কতা";
      regionalTip = "দুপুর ১২টা থেকে ৩টা পর্যন্ত সরাসরি রোদ এড়িয়ে চলুন এবং পর্যাপ্ত পানি ও ওরস্যালাইন পান করুন।";
    } else if (isFoggyRisk) {
      alertLevel = "warning";
      alertTitle = "🌫️ সকাল ও রাতে কুয়াশা সতর্কতা";
      regionalTip = `আর্দ্রতা ${humidity}% হওয়ায় ভোর ও রাতে মহাসড়ক এবং নদীপথে কুয়াশার কারণে দৃশ্যমানতা কম থাকতে পারে।`;
    } else {
      regionalTip = "ঐতিহাসিক স্থান ও দর্শনীয় এলাকা ঘুরে দেখার জন্য পরিবেশ নিরাপদ ও স্বস্তিদায়ক রয়েছে।";
    }
  }

  // স্কোর ১ থেকে ১০-এর মধ্যে সীমাবদ্ধ রাখা (দশমিক ০.৫ বা পূর্ণ সংখ্যা)
  score = Math.max(1, Math.min(10, Math.round(score * 2) / 2));

  // ৮. দিন বনাম রাত ও স্কোর অনুযায়ী Verdict নির্ধারণ
  let verdict = "";
  let subtext = "";
  let scoreColorClass = "text-emerald-400";
  let borderColorClass = "border-emerald-400";

  if (score < 5.5) {
    verdict = "High Weather Alert";
    subtext = penalties.length ? `প্রধান ঝুঁকি: ${penalties.slice(0, 2).join(", ")}।` : "প্রতিকূল আবহাওয়া! নিরাপদ আশ্রয়ে থাকুন।";
    scoreColorClass = "text-rose-400";
    borderColorClass = "border-rose-400";
  } else if (!isDay) {
    // রাতের বেলা (is_day === 0)
    if (temp < 18) {
      verdict = "Night Rest & Campfire Weather";
      subtext = "রাতের শীতল আবহাওয়া—রিসোর্টে বিশ্রাম বা ক্যাম্পফায়ারের জন্য উপযোগী।";
      scoreColorClass = score >= 8 ? "text-emerald-400" : "text-amber-300";
      borderColorClass = score >= 8 ? "border-emerald-400" : "border-amber-400";
    } else {
      verdict = "Calm Night Weather";
      subtext = penalties.length ? `নোট: ${penalties.slice(0, 2).join(", ")}।` : "শান্ত রাতের আবহাওয়া—বিশ্রাম ও রাতের আড্ডার জন্য চমৎকার।";
      scoreColorClass = score >= 8 ? "text-emerald-400" : "text-sky-300";
      borderColorClass = score >= 8 ? "border-emerald-400" : "border-sky-400";
    }
  } else {
    // দিনের বেলা (is_day === 1)
    if (score >= 8.5) {
      verdict = "Ideal for Sightseeing";
      subtext = penalties.length ? `হালকা নোট: ${penalties[0]}।` : "ঘোরাঘুরি ও ফটোগ্রাফির জন্য চমৎকার আবহাওয়া বিরাজ করছে।";
      scoreColorClass = "text-emerald-400";
      borderColorClass = "border-emerald-400";
    } else if (score >= 7.0) {
      verdict = "Pleasant with Minor Caution";
      subtext = penalties.length ? `বিবেচ্য বিষয়: ${penalties.slice(0, 2).join(", ")}।` : "ভ্রমণের জন্য ভালো আবহাওয়া, তবে প্রয়োজনীয় প্রস্তুতি রাখুন।";
      scoreColorClass = "text-teal-300";
      borderColorClass = "border-teal-400";
    } else {
      verdict = "Good with Caution";
      subtext = penalties.length ? `সতর্কতা: ${penalties.slice(0, 2).join(", ")}।` : "সতর্কতার সাথে ভ্রমণ পরিকল্পনা করুন।";
      scoreColorClass = "text-amber-300";
      borderColorClass = "border-amber-400";
    }
  }

  // ৯. বিস্তারিত ৩-পয়েন্ট বিশ্লেষণ (Detailed Condition Breakdown)
  // পয়েন্ট ১: শীত ও তাপমাত্রার অনুভূতি
  let tempBreakdown = "";
  if (temp < 15) {
    tempBreakdown = `তীব্র শীত অনুভূত হচ্ছে (${Math.round(temp)}°C)—রাতের দিকে তাপমাত্রা আরও কমে হাড়কাঁপানো ঠান্ডা পড়তে পারে।`;
  } else if (temp < 18) {
    tempBreakdown = `হালকা থেকে মাঝারি শীত অনুভূত হচ্ছে (${Math.round(temp)}°C), রাত ও ভোরে তাপমাত্রা আরও কমতে পারে।`;
  } else if (temp <= 27) {
    tempBreakdown = `অত্যন্ত আরামদায়ক ও নাতিশীতোষ্ণ তাপমাত্রা (${Math.round(temp)}°C) বিরাজ করছে।`;
  } else if (temp <= 33) {
    tempBreakdown = `হালকা গরম অনুভূত হচ্ছে (${Math.round(temp)}°C), দুপুরে রোদের তীব্রতা বাড়তে পারে।`;
  } else {
    tempBreakdown = `তীব্র গরম অনুভূত হচ্ছে (${Math.round(temp)}°C)—দ্রুত পানিশূন্যতা বা ক্লান্তি আসতে পারে।`;
  }

  // পয়েন্ট ২: রোদ, আকাশ ও কুয়াশার অবস্থা
  let skyBreakdown = "";
  if (!isDay) {
    skyBreakdown = isFoggyRisk
      ? `রাতের আকাশ পরিষ্কার থাকলেও উচ্চ আর্দ্রতায় (${humidity}%) ভোরের দিকে ঘন কুয়াশা ও শিশির পড়তে পারে।`
      : cloudCover > 60
      ? "রাতের আকাশ আংশিক মেঘলা রয়েছে, হালকা বাতাস বইছে।"
      : "রাতের আকাশ পরিষ্কার ও স্নিগ্ধ রয়েছে।";
  } else {
    if (uvMax > 6) {
      skyBreakdown = `কড়া রোদ ও উচ্চ UV Index (${uvMax}) থাকায় সানবার্নের ঝুঁকি রয়েছে—ছাতা ও সানস্ক্রিন ব্যবহার করুন।`;
    } else if (isFoggyRisk) {
      skyBreakdown = `সকালের দিকে কুয়াশা ও আর্দ্রতা (${humidity}%) থাকায় দূরের দৃশ্য কিছুটা ঝাপসা থাকতে পারে।`;
    } else if (cloudCover > 65) {
      skyBreakdown = "আকাশ মেঘাচ্ছন্ন থাকবে, রোদের তাপ কম থাকায় হাঁটাহাঁটিতে স্বস্তি মিলবে।";
    } else {
      skyBreakdown = "দিনের বেলা মিষ্টি রোদ ও পরিষ্কার আকাশ থাকবে—ছবি তোলার জন্য দারুণ আলো।";
    }
  }

  // ১০. পোশাক পরামর্শ (What to Wear)
  let outfitAdvice = "";
  if (temp < 15) {
    outfitAdvice = "ভারী জ্যাকেট বা সোয়েটার, মাফলার, কানটুপি ও মোজা পরা জরুরি।";
  } else if (temp < 19) {
    outfitAdvice = "হালকা শীতের আমেজ রয়েছে—ফুলহাতা টি-শার্টের সাথে হালকা জ্যাকেট, ডেনিম বা হুডি সাথে রাখুন।";
  } else if (temp <= 29) {
    outfitAdvice = "আরামদায়ক ক্যাজুয়াল সুতির পোশাক উপযুক্ত। সন্ধ্যায় বাতাসের জন্য পাতলা ওভারশার্ট রাখতে পারেন।";
  } else {
    outfitAdvice = "হালকা রঙের ঢিলেঢালা সুতির পোশাক পরুন। রোদ থেকে বাঁচতে সানগ্লাস, ক্যাপ ও ছাতা সাথে রাখুন।";
  }

  if (isDay && uvMax > 6) {
    outfitAdvice += " কড়া রোদের জন্য SPF 50+ সানস্ক্রিন ও ছাতা অবশ্যই সাথে নিন।";
  } else if (rainProb >= 50 || precip24h >= 10) {
    outfitAdvice += " বৃষ্টির সম্ভাবনা থাকায় রেইনকোট ও নন-স্লিপ জুতা বেছে নিন।";
  }

  return {
    score,
    verdict,
    subtext,
    scoreColorClass,
    borderColorClass,
    alertLevel,
    alertTitle,
    alertDesc: regionalTip,
    breakdown: {
      tempLine: tempBreakdown,
      skyLine: skyBreakdown,
      safetyLine: regionalTip
    },
    outfitAdvice
  };
}

// ==================== MULTI-DAY & PHOTOGRAPHY EVALUATION (FOR COMPARE MODE) ====================
function evaluateMultiDayComparisonMetrics(location, weatherData, daysCount) {
  const daily = weatherData.daily;
  const hourly = weatherData.hourly;
  const current = weatherData.current;

  const sliceDays = Math.min(daysCount, daily.time.length);
  let sumMaxTemp = 0;
  let sumMinTemp = 0;
  let sumRainProb = 0;
  let sumPrecip = 0;
  let sumWindMax = 0;
  let stormDays = 0;
  let heavyRainDays = 0;
  let coldDays = 0;
  let severeColdDays = 0;

  for (let i = 0; i < sliceDays; i++) {
    const dMax = daily.temperature_2m_max[i] ?? current.temperature_2m;
    const dMin = daily.temperature_2m_min[i] ?? current.temperature_2m;
    const rProb = daily.precipitation_probability_max[i] ?? 0;
    const precip = daily.precipitation_sum[i] ?? 0;
    const wMax = daily.wind_speed_10m_max?.[i] ?? current.wind_speed_10m;
    const wCode = daily.weather_code[i] ?? 0;

    sumMaxTemp += dMax;
    sumMinTemp += dMin;
    sumRainProb += rProb;
    sumPrecip += precip;
    sumWindMax += wMax;

    if ([95, 96, 99].includes(wCode)) stormDays++;
    if (precip >= 25 || rProb >= 75) heavyRainDays++;
    if (dMin < 15) severeColdDays++;
    else if (dMin < 18) coldDays++;
  }

  const avgMaxTemp = sumMaxTemp / sliceDays;
  const avgMinTemp = sumMinTemp / sliceDays;
  // ১ দিনের ট্রিপ হলে বর্তমান তাপমাত্রা ও দিনের গড়ের সমন্বয়, একাধিক দিন হলে মাল্টি-ডে গড়
  const avgTemp = sliceDays === 1 ? (current.temperature_2m + avgMaxTemp) / 2 : (avgMaxTemp + avgMinTemp) / 2;
  const avgRainProb = Math.round(sumRainProb / sliceDays);
  const avgPrecip = sumPrecip / sliceDays;
  const avgWindMax = Math.round(sumWindMax / sliceDays);

  // Hourly থেকে গড় আর্দ্রতা, মেঘ (Cloud Cover) ও দৃশ্যমানতা (Visibility) হিসাব
  const sliceHours = Math.min(sliceDays * 24, hourly.time?.length || 24);
  let sumCloud = 0;
  let sumVisKm = 0;
  let visCount = 0;
  let sumHumidity = 0;
  let humCount = 0;

  for (let h = 0; h < sliceHours; h++) {
    sumCloud += hourly.cloud_cover?.[h] ?? current.cloud_cover ?? 20;
    if (hourly.visibility?.[h] !== undefined && hourly.visibility?.[h] !== null) {
      sumVisKm += hourly.visibility[h] / 1000;
      visCount++;
    }
    if (hourly.relative_humidity_2m?.[h] !== undefined && hourly.relative_humidity_2m?.[h] !== null) {
      sumHumidity += hourly.relative_humidity_2m[h];
      humCount++;
    }
  }

  const avgCloudCover = Math.round(sumCloud / sliceHours);
  const avgVisibilityKm = visCount > 0 ? Math.round((sumVisKm / visCount) * 10) / 10 : 10;
  const avgHumidity = humCount > 0 ? Math.round(sumHumidity / humCount) : current.relative_humidity_2m;

  // ==================== REALISTIC TRAVEL SCORE (1 - 10) ====================
  let travelScore = 10;

  // ১. ঝড় ও বৃষ্টির পেনাল্টি
  if (stormDays > 0) travelScore -= Math.min(4.0, (stormDays / sliceDays) * 5);
  if (avgRainProb >= 70) travelScore -= 3.2;
  else if (avgRainProb >= 45) travelScore -= 1.8;
  else if (avgRainProb >= 25) travelScore -= 0.8;

  // ২. বাতাসের পেনাল্টি
  if (avgWindMax >= 35) travelScore -= 2.5;
  else if (avgWindMax >= 22) travelScore -= 1.3;
  else if (avgWindMax >= 15) travelScore -= 0.5;

  // ৩. শীত ও তাপমাত্রার বাস্তবসম্মত পেনাল্টি (তীব্র শীত < 15°C ও হালকা শীত < 18°C)
  if (avgMaxTemp >= 37) {
    travelScore -= 2.2;
  } else if (avgMaxTemp >= 33) {
    travelScore -= 1.0;
  }

  if (avgMinTemp < 12) {
    travelScore -= 2.2; // হাড়কাঁপানো শীত
  } else if (avgMinTemp < 15 || severeColdDays > 0) {
    travelScore -= 1.5; // তীব্র শীত ও ভোরের ঠান্ডা
  } else if (avgMinTemp < 18 || coldDays > 0) {
    travelScore -= 0.8; // শীতল আবহাওয়া
  }

  // ৪. আর্দ্রতা ও কুয়াশার পেনাল্টি (Humidity > 80% ও শীতল তাপমাত্রায় কুয়াশা)
  const isFoggy = (avgHumidity >= 80 && avgMinTemp <= 19) || avgVisibilityKm < 7;
  if (isFoggy) {
    travelScore -= 1.0;
  } else if (avgHumidity >= 85 && avgMaxTemp > 28) {
    travelScore -= 0.8;
  }

  // ৫. আঞ্চলিক সংবেদনশীলতা (পাহাড় / সমুদ্র)
  if (location.regionType === "hill") {
    if (heavyRainDays > 0 || avgPrecip >= 18) travelScore -= 1.5;
    else if (isFoggy) travelScore -= 0.5; // পাহাড়ি বাঁকে কুয়াশার ঝুঁকি
  } else if (location.regionType === "coastal") {
    if (avgWindMax >= 28 || stormDays > 0) travelScore -= 1.5;
  }

  // ০.৫ ধাপে বাস্তবসম্মত স্কোর রাউন্ডিং
  travelScore = Math.max(1, Math.min(10, Math.round(travelScore * 2) / 2));

  // ==================== REALISTIC PHOTOGRAPHY SCORE (1 - 10) ====================
  let photoScore = 10;

  // ১. দৃশ্যমানতা (Visibility) ও কুয়াশার প্রভাব
  if (avgVisibilityKm < 4) {
    photoScore -= 3.0; // ঘন কুয়াশায় দূরের পাহাড়/দৃশ্য ঝাপসা
  } else if (avgVisibilityKm < 8) {
    photoScore -= 1.5; // হালকা কুয়াশা/ধোঁয়াশা
  } else if (avgVisibilityKm < 12) {
    photoScore -= 0.5;
  }

  // ২. উচ্চ আর্দ্রতায় কুয়াশা/হেইজ পেনাল্টি
  if (avgHumidity >= 85) {
    photoScore -= 1.0;
  } else if (avgHumidity >= 78) {
    photoScore -= 0.5;
  }

  // ৩. আকাশের মেঘ (Cloud Cover) বিশ্লেষণ
  if (avgCloudCover > 80) {
    photoScore -= 3.0; // পুরো মেঘলা আকাশে Golden Light পাওয়া যায় না
  } else if (avgCloudCover > 55) {
    photoScore -= 1.5;
  } else if (avgCloudCover < 10) {
    photoScore -= 0.5; // একদম মেঘহীন আকাশে নাটকীয় রঙ কিছুটা কম থাকে
  }

  // ৪. বৃষ্টির পেনাল্টি
  if (avgRainProb >= 65) photoScore -= 2.2;
  else if (avgRainProb >= 35) photoScore -= 1.0;

  photoScore = Math.max(1.5, Math.min(10, Math.round(photoScore * 2) / 2));

  let photoTagline = "";
  const regionSuffix =
    location.regionType === "hill"
      ? "Clear Hills & Misty Peaks"
      : location.regionType === "coastal"
      ? "Vibrant Horizon & Sunset Glow"
      : location.regionType === "forest"
      ? "Lush Canopy Light"
      : "Crisp Daylight & Heritage";

  if (photoScore >= 8.5) {
    photoTagline = `Golden Light & ${regionSuffix}`;
  } else if (photoScore >= 7.0) {
    photoTagline = `Good Light (${avgVisibilityKm} km দৃশ্যমানতা, ${avgHumidity}% আর্দ্রতা)`;
  } else {
    photoTagline = `Misty / Overcast (${avgVisibilityKm} km দৃশ্যমানতা)`;
  }

  const sunriseIso = daily.sunrise[0];
  const sunsetIso = daily.sunset[0];
  const goldenHourSummary = `${formatTime12Hour(sunriseIso)} & ${addMinutesToIso(sunsetIso, -60)}`;
  const singleSafety = evaluateTravelSafety(location, weatherData);

  return {
    daysCount: sliceDays,
    avgTemp,
    avgMaxTemp,
    avgMinTemp,
    avgRainProb,
    avgWindMax,
    avgHumidity,
    travelScore,
    photoScore,
    photoTagline,
    avgCloudCover,
    avgVisibilityKm,
    goldenHourSummary,
    alertTitle: singleSafety.alertTitle
  };
}

// ==================== MODULE 1: SEARCH, HOTSPOTS, GPS & HISTORY ====================
function renderHotspots() {
  const hotspots = BD_LOCATIONS.filter((loc) => loc.isHotspot);
  dom.hotspotsContainer.innerHTML = hotspots
    .map((spot) => {
      const isActive = spot.id === state.currentLocation.id;
      return `
        <button
          data-loc-id="${spot.id}"
          class="hotspot-btn px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
            isActive
              ? "bg-emerald-400 text-slate-950 border-emerald-300 shadow-md"
              : "bg-white/12 hover:bg-white/25 text-white border-white/20"
          }"
        >
          ${spot.nameBn}
        </button>
      `;
    })
    .join("");

  document.querySelectorAll(".hotspot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const loc = BD_LOCATIONS.find((l) => l.id === btn.dataset.locId);
      if (loc) selectLocation(loc);
    });
  });
}

function handleSearchInput(query) {
  const cleanQuery = query.trim().toLowerCase();
  dom.clearSearchBtn.classList.toggle("hidden", cleanQuery.length === 0);

  if (cleanQuery.length < 1) {
    dom.searchDropdown.classList.add("hidden");
    return;
  }

  const matches = BD_LOCATIONS.filter((loc) => {
    const inBn = loc.nameBn.toLowerCase().includes(cleanQuery);
    const inEn = loc.nameEn.toLowerCase().includes(cleanQuery);
    const inDist = loc.districtBn.toLowerCase().includes(cleanQuery);
    const inDiv = loc.divisionBn.toLowerCase().includes(cleanQuery);
    const inTags = loc.tags.some((t) => t.toLowerCase().includes(cleanQuery));
    return inBn || inEn || inDist || inDiv || inTags;
  }).slice(0, 10);

  if (matches.length === 0) {
    dom.searchDropdown.innerHTML = `
      <div class="p-4 text-center text-xs text-white/70">
        "${query}" নামে কোনো জেলা বা পর্যটন স্পট পাওয়া যায়নি।
      </div>
    `;
  } else {
    dom.searchDropdown.innerHTML = matches
      .map((loc) => {
        const regMeta = REGION_LABELS[loc.regionType] || REGION_LABELS.plain;
        return `
          <button
            type="button"
            data-loc-id="${loc.id}"
            class="search-result-item w-full text-left px-4 py-3 hover:bg-white/15 transition flex items-center justify-between gap-3 cursor-pointer"
          >
            <div>
              <p class="text-sm font-bold text-white">${loc.nameBn} <span class="text-xs font-normal text-white/65">(${loc.nameEn})</span></p>
              <p class="text-xs text-white/70">${loc.districtBn} • ${loc.divisionBn}</p>
            </div>
            <span class="text-[11px] px-2.5 py-1 rounded-lg bg-white/10 text-emerald-300 border border-white/15 whitespace-nowrap">
              <i class="fa-solid ${regMeta.icon} mr-1"></i>${regMeta.labelBn.split(" ")[0]}
            </span>
          </button>
        `;
      })
      .join("");
  }

  dom.searchDropdown.classList.remove("hidden");

  document.querySelectorAll(".search-result-item").forEach((item) => {
    item.addEventListener("click", () => {
      const loc = BD_LOCATIONS.find((l) => l.id === item.dataset.locId);
      if (loc) {
        dom.searchInput.value = "";
        dom.clearSearchBtn.classList.add("hidden");
        dom.searchDropdown.classList.add("hidden");
        selectLocation(loc);
      }
    });
  });
}

function addToRecentHistory(location) {
  state.recentSearches = [
    location.id,
    ...state.recentSearches.filter((id) => id !== location.id)
  ].slice(0, 5);
  localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(state.recentSearches));
  renderRecentHistory();
}

function renderRecentHistory() {
  if (state.recentSearches.length === 0) {
    dom.recentHistoryWrapper.classList.add("hidden");
    return;
  }

  dom.recentHistoryWrapper.classList.remove("hidden");
  dom.recentHistoryList.innerHTML = state.recentSearches
    .map((id) => {
      const loc = BD_LOCATIONS.find((l) => l.id === id);
      if (!loc) return "";
      return `
        <button
          data-loc-id="${loc.id}"
          class="recent-item-btn px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/25 text-white/90 border border-white/15 transition cursor-pointer"
        >
          ${loc.nameBn}
        </button>
      `;
    })
    .join("");

  document.querySelectorAll(".recent-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const loc = BD_LOCATIONS.find((l) => l.id === btn.dataset.locId);
      if (loc) selectLocation(loc);
    });
  });
}

function updateCompareOriginUI() {
  if (!dom.compareUserOriginLabel) return;
  dom.compareUserOriginLabel.innerHTML = `
    <i class="fa-solid fa-location-dot text-emerald-400"></i>
    <span>দূরত্ব হিসাবের উৎস: <strong>${state.userOrigin.labelBn}</strong></span>
  `;
}

function detectUserGPSLocation(forCompareOnly = false) {
  if (!navigator.geolocation) {
    alert("আপনার ব্রাউজার GPS Geolocation সমর্থন করে না।");
    return;
  }

  const targetBtn = forCompareOnly ? dom.refreshCompareGpsBtn : dom.gpsBtn;
  const originalHtml = targetBtn.innerHTML;
  targetBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin text-emerald-300"></i> <span>লোকেশন খোঁজা হচ্ছে...</span>`;
  targetBtn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      let nearestLoc = BD_LOCATIONS[0];
      let minDist = Infinity;

      BD_LOCATIONS.forEach((loc) => {
        const dist = calculateDistanceKm(latitude, longitude, loc.lat, loc.lon);
        if (dist < minDist) {
          minDist = dist;
          nearestLoc = loc;
        }
      });

      targetBtn.innerHTML = originalHtml;
      targetBtn.disabled = false;

      if (minDist <= 600) {
        state.userOrigin = {
          lat: Number(latitude.toFixed(4)),
          lon: Number(longitude.toFixed(4)),
          labelBn: `${nearestLoc.districtBn} (আপনার বর্তমান GPS লোকেশন)`,
          isGps: true
        };
        updateCompareOriginUI();

        if (forCompareOnly) {
          if (!dom.comparisonResultContainer.classList.contains("hidden")) {
            runTwoCityComparison();
          }
        } else {
          const gpsLocationObj = {
            ...nearestLoc,
            nameBn: `${nearestLoc.nameBn} (আপনার বর্তমান অবস্থান)`,
            lat: Number(latitude.toFixed(4)),
            lon: Number(longitude.toFixed(4))
          };
          selectLocation(gpsLocationObj, false);
        }
      } else {
        alert("আপনি বর্তমানে বাংলাদেশের বাইরে অবস্থান করছেন। ডিফল্ট ঢাকা থেকে দূরত্ব হিসাব করা হবে।");
      }
    },
    (error) => {
      targetBtn.innerHTML = originalHtml;
      targetBtn.disabled = false;
      alert("GPS লোকেশন অ্যাক্সেস পাওয়া যায়নি। ব্রাউজার সেটিংস থেকে লোকেশন পারমিশন চালু করুন।");
      console.error(error);
    },
    { timeout: 10000 }
  );
}

// ==================== MODULE 6A: SAVED DESTINATIONS WATCHLIST ====================
function toggleWatchlist(locationId) {
  const index = state.watchlist.indexOf(locationId);
  if (index > -1) {
    state.watchlist.splice(index, 1);
  } else {
    state.watchlist.push(locationId);
  }
  localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(state.watchlist));
  updateWatchlistButtonUI();
  renderWatchlistCards();
}

function updateWatchlistButtonUI() {
  const isSaved = state.watchlist.includes(state.currentLocation.id);
  if (isSaved) {
    dom.watchlistStarIcon.className = "fa-solid fa-star text-amber-400 text-base";
    dom.watchlistBtnText.textContent = "Saved";
    dom.toggleWatchlistBtn.classList.add("bg-amber-400/20", "border-amber-400/40");
  } else {
    dom.watchlistStarIcon.className = "fa-regular fa-star text-amber-300 text-base";
    dom.watchlistBtnText.textContent = "Save";
    dom.toggleWatchlistBtn.classList.remove("bg-amber-400/20", "border-amber-400/40");
  }
}

async function renderWatchlistCards() {
  if (state.watchlist.length === 0) {
    dom.watchlistSection.classList.add("hidden");
    return;
  }

  dom.watchlistSection.classList.remove("hidden");
  dom.watchlistContainer.innerHTML = state.watchlist
    .map((id) => {
      const loc = BD_LOCATIONS.find((l) => l.id === id);
      if (!loc) return "";
      const isSelected = loc.id === state.currentLocation.id;
      return `
        <div
          data-loc-id="${loc.id}"
          class="watchlist-card glass-card rounded-2xl p-3 cursor-pointer hover:bg-white/20 transition flex flex-col justify-between relative group ${
            isSelected ? "ring-2 ring-amber-400" : ""
          }"
        >
          <button
            data-remove-id="${loc.id}"
            title="ওয়াচলিস্ট থেকে সরান"
            class="remove-watchlist-btn absolute top-2 right-2 w-6 h-6 rounded-full bg-slate-950/60 hover:bg-rose-500 text-white/80 hover:text-white text-xs flex items-center justify-center opacity-80 sm:opacity-0 group-hover:opacity-100 transition"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
          <div>
            <p class="text-xs font-bold text-white truncate pr-5">${loc.nameBn}</p>
            <p class="text-[10px] text-white/65">${loc.districtBn}</p>
          </div>
          <div class="mt-2 flex items-center justify-between">
            <span id="wl-temp-${loc.id}" class="text-lg font-extrabold text-amber-300">--°${state.unit}</span>
            <i id="wl-icon-${loc.id}" class="fa-solid fa-cloud-sun text-white/80 text-sm"></i>
          </div>
        </div>
      `;
    })
    .join("");

  document.querySelectorAll(".watchlist-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".remove-watchlist-btn")) return;
      const loc = BD_LOCATIONS.find((l) => l.id === card.dataset.locId);
      if (loc) selectLocation(loc);
    });
  });

  document.querySelectorAll(".remove-watchlist-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWatchlist(btn.dataset.removeId);
    });
  });

  for (const id of state.watchlist) {
    const loc = BD_LOCATIONS.find((l) => l.id === id);
    if (!loc) continue;
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,weather_code,is_day&timezone=Asia%2FDhaka`
      );
      const data = await res.json();
      const tempEl = document.getElementById(`wl-temp-${loc.id}`);
      const iconEl = document.getElementById(`wl-icon-${loc.id}`);
      if (tempEl && data.current) {
        tempEl.textContent = `${formatTemp(data.current.temperature_2m)}°${state.unit}`;
      }
      if (iconEl && data.current) {
        const meta = getWeatherMeta(data.current.weather_code, data.current.is_day);
        iconEl.className = `${meta.icon} text-sm`;
      }
    } catch (err) {
      console.warn("Watchlist mini fetch failed:", id, err);
    }
  }
}

// ==================== MODULE 4: INTERACTIVE PACKING CHECKLIST & EXPORT ====================
function getActiveChecklistForLocation(location, weatherData) {
  const locKey = location.id;
  const current = weatherData.current;
  const daily = weatherData.daily;

  const temp = current.temperature_2m;
  const rainProb = daily.precipitation_probability_max[0] || 0;
  const precip = daily.precipitation_sum[0] || 0;

  const autoItems = [...PACKING_TEMPLATES.essential];

  if (rainProb >= 40 || precip >= 5) {
    autoItems.push(...PACKING_TEMPLATES.rainy);
  }
  if (temp >= 29) {
    autoItems.push(...PACKING_TEMPLATES.sunnyHot);
  }
  if (temp <= 19) {
    autoItems.push(...PACKING_TEMPLATES.cold);
  }
  if (location.regionType === "hill") {
    autoItems.push(...PACKING_TEMPLATES.hill);
  } else if (location.regionType === "coastal") {
    autoItems.push(...PACKING_TEMPLATES.coastal);
  } else if (location.regionType === "forest") {
    autoItems.push(...PACKING_TEMPLATES.forest);
  }

  const uniqueAuto = [...new Set(autoItems)];

  if (!state.checklistState[locKey]) {
    state.checklistState[locKey] = {
      items: uniqueAuto.map((text, idx) => ({
        id: `auto-${idx}-${Date.now()}`,
        text,
        checked: false,
        isCustom: false
      }))
    };
  } else {
    const existingTexts = new Set(state.checklistState[locKey].items.map((i) => i.text));
    uniqueAuto.forEach((text, idx) => {
      if (!existingTexts.has(text)) {
        state.checklistState[locKey].items.push({
          id: `auto-new-${idx}-${Date.now()}`,
          text,
          checked: false,
          isCustom: false
        });
      }
    });
  }

  saveChecklistState();
  return state.checklistState[locKey].items;
}

function saveChecklistState() {
  localStorage.setItem(STORAGE_KEYS.CHECKLIST, JSON.stringify(state.checklistState));
}

function renderPackingChecklist() {
  if (!state.weatherData) return;
  const items = getActiveChecklistForLocation(state.currentLocation, state.weatherData);

  dom.packingChecklistContainer.innerHTML = items
    .map(
      (item) => `
      <li class="flex items-center justify-between gap-2 bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl px-3.5 py-2.5 transition">
        <label class="flex items-center gap-2.5 cursor-pointer flex-1 select-none">
          <input
            type="checkbox"
            data-item-id="${item.id}"
            class="packing-checkbox w-4 h-4 rounded accent-emerald-400 cursor-pointer"
            ${item.checked ? "checked" : ""}
          />
          <span class="text-xs sm:text-sm ${item.checked ? "line-through text-white/50" : "text-white/95"}">
            ${item.text}
          </span>
        </label>
        <button
          type="button"
          data-delete-id="${item.id}"
          title="আইটেম মুছুন"
          class="delete-packing-btn no-print text-white/45 hover:text-rose-400 text-xs p-1 transition cursor-pointer"
        >
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </li>
    `
    )
    .join("");

  const total = items.length;
  const completed = items.filter((i) => i.checked).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  dom.packingProgressText.textContent = `${toBanglaDigits(completed)}/${toBanglaDigits(total)} টি আইটেম সম্পন্ন (${toBanglaDigits(percent)}%)`;
  dom.packingProgressBar.style.width = `${percent}%`;

  document.querySelectorAll(".packing-checkbox").forEach((cb) => {
    cb.addEventListener("change", () => {
      const target = items.find((i) => i.id === cb.dataset.itemId);
      if (target) {
        target.checked = cb.checked;
        saveChecklistState();
        renderPackingChecklist();
      }
    });
  });

  document.querySelectorAll(".delete-packing-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const locKey = state.currentLocation.id;
      state.checklistState[locKey].items = state.checklistState[locKey].items.filter(
        (i) => i.id !== btn.dataset.deleteId
      );
      saveChecklistState();
      renderPackingChecklist();
    });
  });
}

function addCustomPackingItem(text) {
  const clean = text.trim();
  if (!clean) return;
  const locKey = state.currentLocation.id;
  if (!state.checklistState[locKey]) {
    state.checklistState[locKey] = { items: [] };
  }
  state.checklistState[locKey].items.unshift({
    id: `custom-${Date.now()}`,
    text: clean,
    checked: false,
    isCustom: true
  });
  saveChecklistState();
  renderPackingChecklist();
}

function copyTripPlanToClipboard() {
  if (!state.weatherData) return;
  const loc = state.currentLocation;
  const current = state.weatherData.current;
  const safety = evaluateTravelSafety(loc, state.weatherData);
  const items = state.checklistState[loc.id]?.items || [];

  const checklistLines = items
    .map((i) => `${i.checked ? "✅" : "⬜"} ${i.text}`)
    .join("\n");

  const summaryText = `🧭 SafeTour BD — ভ্রমণ ও আবহাওয়া গাইড
📍 গন্তব্য: ${loc.nameBn} (${loc.districtBn}, ${loc.divisionBn})
🌡️ বর্তমান তাপমাত্রা: ${formatTemp(current.temperature_2m)}°${state.unit} (Feels Like: ${formatTemp(current.apparent_temperature)}°${state.unit})
🛡️ Travel Score: ${safety.score}/10 (${safety.verdict})
⚠️ নিরাপত্তা বার্তা: ${safety.alertTitle}
👕 পোশাক পরামর্শ: ${safety.outfitAdvice}

🎒 প্যাকিং চেকলিস্ট:
${checklistLines}

— Generated via SafeTour BD`;

  navigator.clipboard.writeText(summaryText).then(() => {
    const oldText = dom.copyBtnText.textContent;
    dom.copyBtnText.textContent = "কপি হয়েছে!";
    setTimeout(() => {
      dom.copyBtnText.textContent = oldText;
    }, 2000);
  });
}

// ==================== NEW: SHAREABLE GROUP INVITE GENERATOR ====================
function copyGroupInviteToClipboard() {
  if (!state.weatherData) return;

  const loc = state.currentLocation;
  const current = state.weatherData.current;
  const daily = state.weatherData.daily;
  const safety = evaluateTravelSafety(loc, state.weatherData);
  const bestDay = findBestDayToVisit(daily);
  const cloudSea = evaluateCloudSeaProbability(loc, state.weatherData);
  const sosInfo = getLocationSafetyInfo(loc);
  const items = state.checklistState[loc.id]?.items || [];

  const topPacking = items
    .slice(0, 6)
    .map((i) => `• ${i.text}`)
    .join("\n");

  const cloudSeaLine = cloudSea.isApplicable
    ? `\n☁️ মেঘ দেখার সম্ভাবনা: ${toBanglaDigits(cloudSea.probability)}% (সকালের আর্দ্রতা ও বাতাস অনুকূল)`
    : "";

  const attractionsLine =
    loc.attractions && loc.attractions.length
      ? `\n📸 যা যা দেখব: ${loc.attractions.slice(0, 3).join(", ")}`
      : "";

  const inviteMessage = `🎒 চলো ঘুরে আসি ${loc.nameBn}! 🌿✨

বন্ধুরা, আমাদের পরবর্তী ট্যুর প্ল্যান রেডি! আবহাওয়া ও নিরাপত্তার সব আপডেট নিচে দিলাম:

📍 গন্তব্য: ${loc.nameBn} (${loc.districtBn}, ${loc.divisionBn})
🗓️ ভ্রমণের সেরা দিন: ${bestDay.dayLabel} (${bestDay.dateShort}) — ${bestDay.reason}
🌡️ তাপমাত্রা: ${formatTemp(current.temperature_2m)}°${state.unit} (Feels Like ${formatTemp(current.apparent_temperature)}°${state.unit})
🛡️ সেফটি স্কোর: ${toBanglaDigits(safety.score)}/১০ (${safety.verdict})${cloudSeaLine}${attractionsLine}

🎒 ব্যাগে যা যা নিতে হবে:
${topPacking || "• NID কার্ড, পাওয়ার ব্যাংক ও প্রয়োজনীয় পোশাক"}

📡 নেটওয়ার্ক টিপস: ${sosInfo.networks}
🆘 ট্যুরিস্ট পুলিশ: ${sosInfo.touristPolice}

কে কে যাচ্ছো দ্রুত কনফার্ম করো! 🙌
— Planned with SafeTour BD`;

  navigator.clipboard.writeText(inviteMessage).then(() => {
    const oldText = dom.groupInviteBtnText.textContent;
    dom.groupInviteBtnText.textContent = "ইনভাইট কপি হয়েছে!";
    setTimeout(() => {
      dom.groupInviteBtnText.textContent = oldText;
    }, 2200);
  });
}

function exportTripReportAsPDF() {
  const now = new Date();
  dom.printDate.textContent = `রিপোর্ট তৈরির সময়: ${now.toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })} | ${now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`;
  window.print();
}



// ==================== MODULE 5: PHOTOGRAPHER'S GUIDE ====================
function updateGoldenHourCountdown(sunriseIso, sunsetIso) {
  const countdownValEl = document.getElementById("goldenCountdownValue");
  const countdownLblEl = document.getElementById("goldenCountdownLabel");
  const countdownBoxEl = document.getElementById("goldenCountdownBadge");
  if (!countdownValEl || !countdownLblEl || !countdownBoxEl) return;

  const now = new Date();
  const morningStart = new Date(sunriseIso);
  const morningEnd = new Date(morningStart.getTime() + 60 * 60000);

  const eveningEnd = new Date(sunsetIso);
  const eveningStart = new Date(eveningEnd.getTime() - 60 * 60000);

  const blueStart = new Date(sunsetIso);
  const blueEnd = new Date(blueStart.getTime() + 25 * 60000);

  // ১. যদি এখন মর্নিং বা ইভনিং গোল্ডেন আওয়ার চলে
  if ((now >= morningStart && now <= morningEnd) || (now >= eveningStart && now <= eveningEnd)) {
    countdownLblEl.textContent = "✨ লাইভ স্ট্যাটাস:";
    countdownValEl.textContent = "এখনই ছবি তোলার সেরা সময়!";
    countdownBoxEl.className =
      "rounded-xl px-3 py-2 bg-emerald-500/25 border border-emerald-400/60 flex items-center justify-between gap-2";
    return;
  }

  // ২. যদি এখন ইভনিং ব্লু আওয়ার চলে
  if (now >= blueStart && now <= blueEnd) {
    countdownLblEl.textContent = "🌃 ব্লু আওয়ার চলছে:";
    countdownValEl.textContent = "নাইট ও সিটি-লাইট শটের সেরা সময়!";
    countdownBoxEl.className =
      "rounded-xl px-3 py-2 bg-indigo-500/30 border border-indigo-400/60 flex items-center justify-between gap-2";
    return;
  }

  // ৩. পরবর্তী গোল্ডেন আওয়ার পর্যন্ত ঘণ্টা, মিনিট ও সেকেন্ড হিসাব
  let targetTime = null;
  let targetName = "পরবর্তী গোল্ডেন আওয়ার";

  if (now < morningStart) {
    targetTime = morningStart;
    targetName = "মর্নিং গোল্ডেন আওয়ার বাকি";
  } else if (now < eveningStart) {
    targetTime = eveningStart;
    targetName = "ইভনিং গোল্ডেন আওয়ার বাকি";
  } else {
    targetTime = new Date(morningStart.getTime() + 24 * 60 * 60000);
    targetName = "আগামীকাল মর্নিং গোল্ডেন আওয়ার";
  }

  const diffMs = Math.max(0, targetTime - now);
  const totalSeconds = Math.floor(diffMs / 1000);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const pad2 = (n) => String(n).padStart(2, "0");
  const bnHrs = toBanglaDigits(pad2(hrs));
  const bnMins = toBanglaDigits(pad2(mins));
  const bnSecs = toBanglaDigits(pad2(secs));

  countdownLblEl.textContent = `${targetName}:`;
  countdownValEl.textContent =
    hrs > 0
      ? `${bnHrs} ঘণ্টা ${bnMins} মিনিট ${bnSecs} সেকেন্ড`
      : `${bnMins} মিনিট ${bnSecs} সেকেন্ড`;

  countdownBoxEl.className =
    "rounded-xl px-3 py-2 bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-indigo-500/20 border border-amber-400/40 flex items-center justify-between gap-2";
}

function getSunDirectionAdvice(location) {
  const region = location.regionType;
  if (region === "coastal") {
    return "সকালে পূর্ব-দক্ষিণ দিকে সমুদ্রের ওপর সূর্যোদয়ের সোনালি প্রতিফলন এবং বিকেলে পশ্চিম দিগন্তে সূর্যাস্তের দিকে মুখ করে সিলুয়েট ছবি তুলুন।";
  }
  if (region === "hill") {
    return "ভোর ও সকালে পূর্ব দিকের পাহাড়ি উপত্যকায় মুখ করে মেঘ ও সূর্যোদয়ের আলো ধরুন; বিকেলে পশ্চিম আকাশের নরম আলোয় পাহাড়ের স্তরগুলো সবচেয়ে স্পষ্ট আসে।";
  }
  if (region === "forest") {
    return "সকালে পূর্ব দিক থেকে গাছের ফাঁক দিয়ে আসা তির্যক আলোয় (Sunbeams) শট নিন এবং বিকেলে নদীর পশ্চিম পাড়ের প্রতিফলন ফ্রেম করুন।";
  }
  return "সকালে সূর্য পূর্ব দিকে থাকায় পশ্চিমমুখী হয়ে পোর্ট্রেট তুলুন (নরম ফ্রন্ট-লাইট পাবেন), আর বিকেলে পশ্চিমের সূর্যকে পেছনে রেখে ড্রামাটিক ব্যাক-লাইট শট নিন।";
}

function getProCameraWeatherTip(weatherData) {
  const current = weatherData.current;
  const code = current.weather_code;
  const cloud = current.cloud_cover ?? 20;
  const humidity = current.relative_humidity_2m ?? 70;
  const wind = current.wind_speed_10m ?? 8;
  const temp = current.temperature_2m ?? 25;

  const isFoggy = (humidity >= 80 && temp <= 21) || [45, 48].includes(code);
  const isRainy = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code);

  if (isRainy) {
    return "বৃষ্টিভেজা পরিবেশে রাস্তার বা পানির ওপর আলো-ছায়ার রিফ্লেকশন শট নিন। লেন্সে বৃষ্টির ফোঁটা এড়াতে লেন্স হুড ব্যবহার করুন এবং ISO কিছুটা বাড়িয়ে রাখুন।";
  }
  if (isFoggy) {
    return `কুয়াশাচ্ছন্ন আবহাওয়ায় (আর্দ্রতা ${toBanglaDigits(humidity)}%) মিস্টি ল্যান্ডস্কেপ ও রহস্যময় পাহাড়/নদীর স্তর ধরতে টেলিফটো জুম ব্যবহার করুন; ওভার-এক্সপোজার এড়াতে EV -0.3 কমিয়ে রাখুন।`;
  }
  if (cloud >= 20 && cloud <= 55) {
    return `আকাশে হালকা মেঘ (${toBanglaDigits(cloud)}%) থাকায় সূর্যাস্তের সময় লালচে-সোনালি রঙের দারুণ টেক্সচার পাবেন—HDR মোড অন রেখে ওয়াইড-অ্যাঙ্গেল ল্যান্ডস্কেপ তুলুন।`;
  }
  if (wind >= 20) {
    return `বাতাসের গতি বেশি (${toBanglaDigits(Math.round(wind))} km/h) থাকায় লং-এক্সপোজার বা নাইট শটের জন্য শক্ত ট্রাইপড ব্যবহার করুন এবং চলমান সাবজেক্টের জন্য শাটার স্পিড ১/৫০০s-এর ওপরে রাখুন।`;
  }
  return "পরিষ্কার আকাশ ও ঝকঝকে আলোয় পোর্ট্রেট, সিলুয়েট এবং স্টার-ট্রেইল ফটোগ্রাফির জন্য আদর্শ পরিবেশ—শার্প ছবির জন্য অ্যাপারচার f/8 থেকে f/11 ব্যবহার করুন।";
}

function renderPhotographersGuide(daily) {
  const sunriseIso = daily.sunrise[0];
  const sunsetIso = daily.sunset[0];

  dom.sunriseTime.textContent = formatTime12Hour(sunriseIso);
  dom.sunsetTime.textContent = formatTime12Hour(sunsetIso);

  // ১. মর্নিং ও ইভনিং গোল্ডেন আওয়ার
  const morningStart = formatTime12Hour(sunriseIso);
  const morningEnd = addMinutesToIso(sunriseIso, 60);
  dom.morningGoldenHour.textContent = `${morningStart} - ${morningEnd}`;

  const eveningStart = addMinutesToIso(sunsetIso, -60);
  const eveningEnd = formatTime12Hour(sunsetIso);
  dom.eveningGoldenHour.textContent = `${eveningStart} - ${eveningEnd}`;

  // ২. ইভনিং ব্লু আওয়ার (সূর্যাস্তের ঠিক পরের ২৫ মিনিট)
  const blueHourEl = document.getElementById("eveningBlueHour");
  if (blueHourEl) {
    const blueStart = formatTime12Hour(sunsetIso);
    const blueEnd = addMinutesToIso(sunsetIso, 25);
    blueHourEl.textContent = `${blueStart} - ${blueEnd}`;
  }

  // ৩. দিনের ব্যাপ্তি
  const diffMs = new Date(sunsetIso) - new Date(sunriseIso);
  const totalMins = Math.floor(diffMs / 60000);
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  dom.daylightDuration.textContent = `${toBanglaDigits(hrs)} ঘণ্টা ${toBanglaDigits(mins)} মি.`;

  // ৪. ক্যামেরা ও সূর্যের দিক + আবহাওয়াভিত্তিক প্রো টিপ
  const sunDirEl = document.getElementById("sunDirectionTip");
  if (sunDirEl) {
    sunDirEl.textContent = getSunDirectionAdvice(state.currentLocation);
  }
  const proTipEl = document.getElementById("proCameraTipText");
  if (proTipEl && state.weatherData) {
    proTipEl.textContent = getProCameraWeatherTip(state.weatherData);
  }

  // ৫. প্রতি ১ সেকেন্ড পরপর লাইভ কাউন্টডাউন চালু রাখা
  if (state.countdownInterval) {
    clearInterval(state.countdownInterval);
    state.countdownInterval = null;
  }
  updateGoldenHourCountdown(sunriseIso, sunsetIso);
  state.countdownInterval = setInterval(() => {
    updateGoldenHourCountdown(sunriseIso, sunsetIso);
  }, 1000);
}




// ==================== MODULE 7: VISUAL FORECAST & CHART.JS ====================
function renderHourlyChart(hourly) {
  const now = new Date();
  const currentHourIndex = hourly.time.findIndex((t) => new Date(t) >= now);
  const startIdx = currentHourIndex >= 0 ? currentHourIndex : 0;

  const next24Times = hourly.time.slice(startIdx, startIdx + 24);
  const next24Temps = hourly.temperature_2m
    .slice(startIdx, startIdx + 24)
    .map((t) => formatTemp(t));

  const labels = next24Times.map((t) =>
    new Date(t).toLocaleTimeString("en-US", { hour: "numeric", hour12: true })
  );

  if (state.hourlyChart) {
    state.hourlyChart.destroy();
  }

  const ctx = dom.hourlyTempChart.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 0, 260);
  gradient.addColorStop(0, "rgba(52, 211, 153, 0.45)");
  gradient.addColorStop(1, "rgba(56, 189, 248, 0.02)");

  state.hourlyChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: `তাপমাত্রা (°${state.unit})`,
          data: next24Temps,
          borderColor: "#34d399",
          backgroundColor: gradient,
          borderWidth: 3,
          pointBackgroundColor: "#fbbf24",
          pointBorderColor: "#0f172a",
          pointRadius: 3.5,
          pointHoverRadius: 6,
          fill: true,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          titleColor: "#fbbf24",
          bodyColor: "#ffffff",
          padding: 10,
          cornerRadius: 10,
          callbacks: {
            label: (context) => ` তাপমাত্রা: ${context.parsed.y}°${state.unit}`
          }
        }
      },
      scales: {
        x: {
          grid: { color: "rgba(255, 255, 255, 0.08)" },
          ticks: { color: "rgba(255, 255, 255, 0.75)", maxTicksLimit: 8, font: { size: 11 } }
        },
        y: {
          grid: { color: "rgba(255, 255, 255, 0.08)" },
          ticks: {
            color: "rgba(255, 255, 255, 0.75)",
            font: { size: 11 },
            callback: (val) => `${val}°`
          }
        }
      }
    }
  });
}

function renderSevenDayForecast(daily) {
  dom.sevenDayForecastContainer.innerHTML = daily.time
    .map((dateStr, idx) => {
      const meta = getWeatherMeta(daily.weather_code[idx], 1);
      const maxT = formatTemp(daily.temperature_2m_max[idx]);
      const minT = formatTemp(daily.temperature_2m_min[idx]);
      const rainProb = daily.precipitation_probability_max[idx] ?? 0;

      return `
        <div class="bg-white/10 hover:bg-white/18 border border-white/15 rounded-2xl p-3.5 text-center flex flex-col items-center justify-between transition">
          <p class="text-xs font-bold text-white">${getBengaliDayName(dateStr, idx)}</p>
          <p class="text-[10px] text-white/60">${dateStr.slice(5)}</p>
          <div class="my-2.5 text-2xl">
            <i class="${meta.icon}"></i>
          </div>
          <div class="text-xs font-extrabold">
            <span class="text-amber-300">${maxT}°</span>
            <span class="text-white/50 mx-1">/</span>
            <span class="text-sky-200">${minT}°</span>
          </div>
          <div class="mt-2 inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-200">
            <i class="fa-solid fa-droplet text-[9px]"></i>
            <span>${toBanglaDigits(rainProb)}%</span>
          </div>
        </div>
      `;
    })
    .join("");
}

// ==================== MODULE 6B: ENHANCED TWO-CITY COMPARISON MODE ====================
function populateCompareDropdowns() {
  const optionsHtml = BD_LOCATIONS.map(
    (loc) => `<option value="${loc.id}">${loc.nameBn} (${loc.districtBn})</option>`
  ).join("");

  dom.compareCityA.innerHTML = optionsHtml;
  dom.compareCityB.innerHTML = optionsHtml;

  dom.compareCityA.value = "sylhet-city";
  dom.compareCityB.value = "bandarban-hill";
}

// ==================== RESET COMPARE MODAL STATE ====================
function resetCompareModal() {
  // ১. আগের রেজাল্ট কন্টেইনার হাইড ও কার্ড ক্লিয়ার করা
  if (dom.comparisonResultContainer) {
    dom.comparisonResultContainer.classList.add("hidden");
  }
  if (dom.compareCardsGrid) {
    dom.compareCardsGrid.innerHTML = "";
  }
  if (dom.compareWinnerTitle) dom.compareWinnerTitle.textContent = "--";
  if (dom.compareWinnerReason) dom.compareWinnerReason.textContent = "--";
  if (dom.comparePhotoVerdictText) dom.comparePhotoVerdictText.textContent = "--";

  // ২. ড্রপডাউনগুলো ডিফল্ট অবস্থায় ফিরিয়ে আনা (ঢাকা বনাম সাজেক ভ্যালি, মেয়াদ ১ দিন)
  if (dom.compareCityA) {
    dom.compareCityA.value = "dhaka"; // চাইলে "coxs-bazar" দিতে পারেন
  }
  if (dom.compareCityB) {
    dom.compareCityB.value = "sajek-valley"; // চাইলে "sylhet-city" দিতে পারেন
  }
  if (dom.compareDurationSelect) {
    dom.compareDurationSelect.value = "1";
  }
}

async function runTwoCityComparison() {
  const idA = dom.compareCityA.value;
  const idB = dom.compareCityB.value;
  const selectedDays = parseInt(dom.compareDurationSelect.value, 10) || 3;

  if (idA === idB) {
    alert("তুলনা করার জন্য দুটি ভিন্ন গন্তব্য নির্বাচন করুন।");
    return;
  }

  const locA = BD_LOCATIONS.find((l) => l.id === idA);
  const locB = BD_LOCATIONS.find((l) => l.id === idB);

  if (!locA || !locB) {
    alert("নির্বাচিত গন্তব্যের কো-অর্ডিনেট পাওয়া যায়নি।");
    return;
  }

  dom.runComparisonBtn.disabled = true;
  dom.runComparisonBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>বিশ্লেষণ করা হচ্ছে...</span>`;

  try {
    // প্রতিটি শহরের নিজস্ব Latitude ও Longitude দিয়ে আলাদা আলাদা API URL তৈরি
    const urlA = `https://api.open-meteo.com/v1/forecast?latitude=${locA.lat}&longitude=${locA.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,cloud_cover,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FDhaka&forecast_days=7`;
    const urlB = `https://api.open-meteo.com/v1/forecast?latitude=${locB.lat}&longitude=${locB.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,cloud_cover,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FDhaka&forecast_days=7`;

    const [resA, resB] = await Promise.all([
      fetch(urlA, { cache: "no-store" }),
      fetch(urlB, { cache: "no-store" })
    ]);

    if (!resA.ok || !resB.ok) {
      throw new Error("Compare API fetch failed");
    }

    const dataA = await resA.json();
    const dataB = await resB.json();

    // ১. দুটি শহরের আলাদা আলাদা Multi-Day Weather, Travel Score ও Photography Rating হিসাব
    const evalA = evaluateMultiDayComparisonMetrics(locA, dataA, selectedDays);
    const evalB = evaluateMultiDayComparisonMetrics(locB, dataB, selectedDays);

    // ২. ইউজারের অবস্থান থেকে Haversine দূরত্ব ও ভ্রমণ সময়
    const straightKmA = calculateDistanceKm(state.userOrigin.lat, state.userOrigin.lon, locA.lat, locA.lon);
    const straightKmB = calculateDistanceKm(state.userOrigin.lat, state.userOrigin.lon, locB.lat, locB.lon);
    const travelA = estimateRoadTravel(straightKmA, locA.regionType);
    const travelB = estimateRoadTravel(straightKmB, locB.regionType);
    const closerCity = travelA.roadKm <= travelB.roadKm ? "A" : "B";

    // ৩. চূড়ান্ত পরামর্শ (Winner Verdict)
    const bnDays = toBanglaDigits(selectedDays);
    dom.compareDurationBadge.textContent = `🏆 ${bnDays} দিনের ভ্রমণের চূড়ান্ত পরামর্শ (Winner Verdict)`;

    let winnerTitle = "";
    let winnerReason = "";

    if (evalA.travelScore > evalB.travelScore) {
      winnerTitle = `${locA.nameBn} ভ্রমণের জন্য অধিক নিরাপদ ও অনুকূল!`;
      winnerReason = `আগামী ${bnDays} দিনের আবহাওয়া বিশ্লেষণে ${locA.nameBn}-এর Travel Score (${toBanglaDigits(evalA.travelScore)}/১০), যা ${locB.nameBn}-এর (${toBanglaDigits(evalB.travelScore)}/১০) চেয়ে এগিয়ে। তাপমাত্রা (${formatTemp(evalA.avgMinTemp)}°-${formatTemp(evalA.avgMaxTemp)}°${state.unit}) ও দৃশ্যমানতা ভ্রমণের জন্য বেশি অনুকূল।`;
    } else if (evalB.travelScore > evalA.travelScore) {
      winnerTitle = `${locB.nameBn} ভ্রমণের জন্য অধিক নিরাপদ ও অনুকূল!`;
      winnerReason = `আগামী ${bnDays} দিনের আবহাওয়া বিশ্লেষণে ${locB.nameBn}-এর Travel Score (${toBanglaDigits(evalB.travelScore)}/১০), যা ${locA.nameBn}-এর (${toBanglaDigits(evalA.travelScore)}/১০) চেয়ে এগিয়ে। তাপমাত্রা (${formatTemp(evalB.avgMinTemp)}°-${formatTemp(evalB.avgMaxTemp)}°${state.unit}) ও দৃশ্যমানতা ভ্রমণের জন্য বেশি অনুকূল।`;
    } else {
      winnerTitle = `${locA.nameBn} এবং ${locB.nameBn} — দুটিই সমান উপযোগী!`;
      winnerReason = `আগামী ${bnDays} দিনে উভয় গন্তব্যের Travel Score (${toBanglaDigits(evalA.travelScore)}/১০) সমান। দূরত্ব (${locA.nameBn}: ${toBanglaDigits(travelA.roadKm)} কি.মি. বনাম ${locB.nameBn}: ${toBanglaDigits(travelB.roadKm)} কি.মি.) ও পছন্দের দর্শনীয় স্থান দেখে বেছে নিন।`;
    }

    // ৪. ফটোগ্রাফি বিজয়ী নির্ধারণ
    let photoVerdictText = "";
    if (evalA.photoScore > evalB.photoScore) {
      photoVerdictText = `ছবি তোলার জন্য সেরা: ${locA.nameBn} (Photography Score: ${toBanglaDigits(evalA.photoScore)}/১০ — ${evalA.photoTagline})`;
    } else if (evalB.photoScore > evalA.photoScore) {
      photoVerdictText = `ছবি তোলার জন্য সেরা: ${locB.nameBn} (Photography Score: ${toBanglaDigits(evalB.photoScore)}/১০ — ${evalB.photoTagline})`;
    } else {
      photoVerdictText = `ছবি তোলার জন্য উভয় গন্তব্যই দারুণ (${toBanglaDigits(evalA.photoScore)}/১০ — Golden Hour আলো অনুকূল)`;
    }

    dom.compareWinnerTitle.textContent = winnerTitle;
    dom.compareWinnerReason.textContent = winnerReason;
    dom.comparePhotoVerdictText.textContent = photoVerdictText;

    // ৫. পাশাপাশি তুলনা কার্ড রেন্ডার
    const buildDetailedCityCard = (loc, data, evalMetrics, travelInfo, isTravelWinner, isCloser, isPhotoWinner) => {
      const curr = data.current;
      const meta = getWeatherMeta(curr.weather_code, curr.is_day);
      const attractionsList = (loc.attractions || ["প্রাকৃতিক সৌন্দর্য ও স্থানীয় ঐতিহ্য"])
        .map(
          (spot) =>
            `<span class="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-white/10 text-white/95 border border-white/15">
              <i class="fa-solid fa-map-pin text-amber-300 text-[10px]"></i> ${spot}
            </span>`
        )
        .join("");

      const travelScoreColor =
        evalMetrics.travelScore >= 8.5
          ? "text-emerald-400"
          : evalMetrics.travelScore >= 7.0
          ? "text-amber-300"
          : "text-rose-400";

      return `
        <div class="rounded-2xl p-5 border flex flex-col justify-between space-y-4 ${
          isTravelWinner
            ? "bg-emerald-500/15 border-emerald-400/50 ring-1 ring-emerald-400/40"
            : "bg-white/10 border-white/15"
        }">
          <!-- Card Top Header -->
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex flex-wrap items-center gap-1.5">
                <h5 class="text-lg sm:text-xl font-extrabold text-white">${loc.nameBn}</h5>
                ${
                  isTravelWinner
                    ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400 text-slate-950">🏆 Best Overall</span>`
                    : ""
                }
                ${
                  isCloser
                    ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-400/25 text-sky-200 border border-sky-400/40">📍 নিকটবর্তী গন্তব্য</span>`
                    : ""
                }
              </div>
              <p class="text-xs text-white/70 mt-0.5">${loc.districtBn} • ${loc.divisionBn} (${loc.lat}°N, ${loc.lon}°E)</p>
            </div>
            <div class="text-right">
              <p class="text-[11px] text-white/70">${bnDays} দিনের স্কোর</p>
              <p class="text-2xl font-black ${travelScoreColor}">${toBanglaDigits(evalMetrics.travelScore)}/১০</p>
            </div>
          </div>

          <!-- Multi-Day Weather & Temperature Summary -->
          <div class="flex items-center justify-between py-2.5 px-3.5 rounded-xl bg-slate-950/40 border border-white/10">
            <div class="flex items-center gap-3">
              <i class="${meta.icon} text-3xl"></i>
              <div>
                <p class="text-xs text-white/70">বর্তমান: ${formatTemp(curr.temperature_2m)}°${state.unit} | ${bnDays} দিনের গড়:</p>
                <p class="text-xl font-black text-white">
                  ${formatTemp(evalMetrics.avgTemp)}°${state.unit}
                  <span class="text-xs font-normal text-white/70">(${formatTemp(evalMetrics.avgMinTemp)}° - ${formatTemp(evalMetrics.avgMaxTemp)}°)</span>
                </p>
              </div>
            </div>
            <div class="text-right text-xs space-y-0.5">
              <p class="text-sky-300 font-bold"><i class="fa-solid fa-cloud-rain mr-1"></i>বৃষ্টি: ${toBanglaDigits(evalMetrics.avgRainProb)}%</p>
              <p class="text-teal-300 font-semibold"><i class="fa-solid fa-wind mr-1"></i>বাতাস: ${toBanglaDigits(evalMetrics.avgWindMax)} km/h</p>
              <p class="text-indigo-200 font-semibold"><i class="fa-solid fa-droplet mr-1"></i>আর্দ্রতা: ${toBanglaDigits(evalMetrics.avgHumidity)}%</p>
            </div>
          </div>

          <!-- Distance & Travel Time from User Origin -->
          <div class="rounded-xl p-3 border ${
            isCloser ? "bg-sky-500/15 border-sky-400/40" : "bg-white/5 border-white/10"
          } flex items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-route text-sky-300 text-base"></i>
              <div>
                <p class="text-white/70">সড়কপথে আনুমানিক দূরত্ব</p>
                <p class="font-extrabold text-white text-sm">প্রায় ${toBanglaDigits(travelInfo.roadKm)} কি.মি.</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-white/70">যাতায়াত সময়</p>
              <p class="font-bold text-amber-200">${travelInfo.durationBn}</p>
            </div>
          </div>

          <!-- Photography Score & Golden Hour Rating -->
          <div class="rounded-xl p-3 border ${
            isPhotoWinner ? "bg-amber-500/15 border-amber-400/45" : "bg-white/5 border-white/10"
          } space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <i class="fa-solid fa-camera"></i> Photography Rating
              </span>
              <span class="text-xs font-extrabold px-2 py-0.5 rounded bg-amber-400/20 text-amber-200">
                ${toBanglaDigits(evalMetrics.photoScore)}/১০ — ${evalMetrics.photoTagline}
              </span>
            </div>
            <div class="flex flex-wrap items-center justify-between text-[11px] text-white/75 pt-0.5">
              <span>মেঘ: ${toBanglaDigits(evalMetrics.avgCloudCover)}% • দৃশ্যমানতা: ${toBanglaDigits(evalMetrics.avgVisibilityKm)} km</span>
              <span>Golden Hour: ${evalMetrics.goldenHourSummary}</span>
            </div>
          </div>

          <!-- Top Sightseeing Spots -->
          <div class="space-y-1.5">
            <p class="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <i class="fa-solid fa-binoculars"></i> প্রধান দর্শনীয় স্থানসমূহ (Top Sightseeing):
            </p>
            <div class="flex flex-wrap gap-1.5">
              ${attractionsList}
            </div>
          </div>

          <!-- Regional Safety Note -->
          <p class="text-[11px] text-white/80 bg-slate-950/35 rounded-xl p-2.5 border border-white/10">
            <strong>নিরাপত্তা বার্তা:</strong> ${evalMetrics.alertTitle}
          </p>
        </div>
      `;
    };

    const isAWinner = evalA.travelScore >= evalB.travelScore;
    const isBWinner = evalB.travelScore > evalA.travelScore;
    const isAPhotoBest = evalA.photoScore >= evalB.photoScore;
    const isBPhotoBest = evalB.photoScore > evalA.photoScore;

    dom.compareCardsGrid.innerHTML =
      buildDetailedCityCard(locA, dataA, evalA, travelA, isAWinner, closerCity === "A", isAPhotoBest) +
      buildDetailedCityCard(locB, dataB, evalB, travelB, isBWinner, closerCity === "B", isBPhotoBest);

    dom.comparisonResultContainer.classList.remove("hidden");
  } catch (err) {
    alert("তুলনামূলক ডেটা আনতে সমস্যা হয়েছে। ইন্টারনেট সংযোগ পরীক্ষা করুন।");
    console.error(err);
  } finally {
    dom.runComparisonBtn.disabled = false;
    dom.runComparisonBtn.innerHTML = `<i class="fa-solid fa-bolt"></i> <span>তুলনা ও সেরা গন্তব্য যাচাই করুন</span>`;
  }
}


// ==================== MASTER UI RENDERER ====================
function renderDashboard() {
  if (!state.weatherData) return;

  const loc = state.currentLocation;
  
  // Real Feel ব্যাকগ্রাউন্ড ও প্রকৃতির শব্দ আপডেট
  LivingAtmosphere.updateScene(loc, state.weatherData);
  AmbientNatureAudio.setLocationEnvironment(loc);
  
  const current = state.weatherData.current;
  const daily = state.weatherData.daily;
  const hourly = state.weatherData.hourly;

  const meta = getWeatherMeta(current.weather_code, current.is_day);
  const regMeta = REGION_LABELS[loc.regionType] || REGION_LABELS.plain;

  document.body.className = `text-white antialiased selection:bg-amber-400 selection:text-slate-900 ${meta.theme}`;

  dom.regionBadge.innerHTML = `<i class="fa-solid ${regMeta.icon} mr-1"></i> ${regMeta.labelBn}`;
  dom.divisionBadge.textContent = loc.divisionBn;
  dom.locationName.textContent = loc.nameBn;
  const timeStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  dom.locationSub.textContent = `${loc.districtBn} (${loc.lat}°N, ${loc.lon}°E) • আপডেট: ${timeStr}`;

  dom.weatherIconBox.innerHTML = `<i class="${meta.icon}"></i>`;
  dom.currentTemp.textContent = formatTemp(current.temperature_2m);
  dom.tempUnitSymbol.textContent = `°${state.unit}`;
  dom.weatherConditionText.textContent = meta.textBn;
  dom.feelsLikeTemp.textContent = `${formatTemp(current.apparent_temperature)}°${state.unit}`;
  dom.rainProbSummary.textContent = `বৃষ্টির সম্ভাবনা: ${toBanglaDigits(daily.precipitation_probability_max[0] ?? 0)}%`;

  dom.humidityValue.textContent = `${current.relative_humidity_2m}%`;
  dom.windSpeedValue.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  
  // ১. রাতের UV Index ফিক্স (is_day === 0 হলে সবসময় 0 (Night) দেখাবে)
  const isDayNow = current.is_day === 1;
  dom.uvIndexValue.textContent = isDayNow ? `${daily.uv_index_max[0] ?? 0}` : "0 (Night)";
  dom.precipitationValue.textContent = `${daily.precipitation_sum[0] ?? 0} mm`;

  // ২. Real-Time AQI রেন্ডার ও >150 হলে মাস্ক সতর্কতা
  const usAqi = state.airQualityData?.current?.us_aqi ?? null;
  const aqiEval = getAqiEvaluation(usAqi);
  dom.aqiValue.textContent = aqiEval.valueText;
  dom.aqiValue.className = `text-base sm:text-lg font-extrabold ${aqiEval.colorClass}`;
  dom.aqiStatusText.textContent = aqiEval.statusText;
  dom.aqiMetricCard.className = `col-span-2 sm:col-span-1 rounded-2xl p-3.5 border transition ${aqiEval.cardBorder}`;

  // ৩. Cloud-Sea Predictor রেন্ডার (শুধু পাহাড়ি গন্তব্যের জন্য)
  const cloudSea = evaluateCloudSeaProbability(loc, state.weatherData);
  if (cloudSea.isApplicable) {
    dom.cloudSeaBox.classList.remove("hidden");
    dom.cloudSeaPercent.textContent = `${toBanglaDigits(cloudSea.probability)}%`;
    dom.cloudSeaBar.style.width = `${cloudSea.probability}%`;
    dom.cloudSeaDesc.textContent = cloudSea.description;
  } else {
    dom.cloudSeaBox.classList.add("hidden");
  }

  // ৪. আগামী ৭ দিনের মধ্যে সেরা ভ্রমণ দিন (Best Day to Visit) ব্যাজ
  const bestDay = findBestDayToVisit(daily);
  dom.bestDayText.innerHTML = `সেরা ভ্রমণ দিন: <strong class="text-white underline decoration-amber-400">${bestDay.dayLabel} (${bestDay.dateShort})</strong> — ${bestDay.reason}`;
  
  dom.precipitationValue.textContent = `${daily.precipitation_sum[0] ?? 0} mm`;

  const safety = evaluateTravelSafety(loc, state.weatherData);
  dom.suitabilityVerdict.textContent = safety.verdict;
  dom.suitabilityVerdict.className = `text-lg sm:text-xl font-extrabold mt-0.5 ${safety.scoreColorClass}`;
  dom.suitabilitySubtext.textContent = safety.subtext;
  dom.travelScoreNumber.textContent = toBanglaDigits(safety.score);
  dom.travelScoreNumber.className = `text-2xl sm:text-3xl font-black ${safety.scoreColorClass}`;
  dom.travelScoreNumber.parentElement.className = `flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-950/50 border-2 ${safety.borderColorClass} flex flex-col items-center justify-center`;

  if (safety.alertLevel === "danger") {
    dom.regionalAlertBox.className = "mt-4 rounded-2xl p-4 border bg-rose-500/20 border-rose-400/50";
    dom.regionalAlertIcon.className = "fa-solid fa-triangle-exclamation text-rose-300 text-lg mt-0.5";
  } else if (safety.alertLevel === "warning") {
    dom.regionalAlertBox.className = "mt-4 rounded-2xl p-4 border bg-amber-500/20 border-amber-400/50";
    dom.regionalAlertIcon.className = "fa-solid fa-circle-exclamation text-amber-300 text-lg mt-0.5";
  } else {
    dom.regionalAlertBox.className = "mt-4 rounded-2xl p-4 border bg-emerald-500/15 border-emerald-400/35";
    dom.regionalAlertIcon.className = "fa-solid fa-circle-check text-emerald-300 text-lg mt-0.5";
  }
  dom.regionalAlertTitle.textContent = safety.alertTitle;
  dom.regionalAlertDesc.innerHTML = `
    <ul class="space-y-1.5 mt-1 text-xs text-white/90 list-none">
      <li class="flex items-start gap-2">
        <span class="text-sky-300 mt-0.5">•</span>
        <span><strong>তাপমাত্রা ও অনুভূতি:</strong> ${safety.breakdown.tempLine}</span>
      </li>
      <li class="flex items-start gap-2">
        <span class="text-amber-300 mt-0.5">•</span>
        <span><strong>রোদ ও আকাশ:</strong> ${safety.breakdown.skyLine}</span>
      </li>
      <li class="flex items-start gap-2">
        <span class="text-emerald-300 mt-0.5">•</span>
        <span><strong>ভ্রমণ ও নিরাপত্তা:</strong> ${safety.breakdown.safetyLine}</span>
      </li>
    </ul>
  `;
  dom.outfitAdviceText.textContent = safety.outfitAdvice;

  updateWatchlistButtonUI();
  renderHotspots();
  renderPackingChecklist();
  renderPhotographersGuide(daily);
  renderHourlyChart(hourly);
  renderSevenDayForecast(daily);
  
  // SOS Helpline & Mobile Network Guide রেন্ডার
  const sosInfo = getLocationSafetyInfo(loc);
  dom.sosNetworkText.textContent = sosInfo.networks;
  dom.sosNetworkNote.textContent = sosInfo.networkNote;
  dom.sosTouristPoliceNumber.textContent = sosInfo.touristPolice;
  dom.sosTouristPoliceZone.textContent = sosInfo.touristZone;
  dom.sosLocalEmergencyNumber.textContent = sosInfo.localEmergency;
  dom.sosLocalEmergencyNote.textContent = sosInfo.localNote;
  
  // Next-Gen Spatial HUD অ্যানিমেশন, স্ক্যান পালস ও টেলিমেট্রি কাউন্ট-আপ চালু
  SpatialHUD.refreshHUD();
  
}

// ==================== LOCATION SELECTION FLOW ====================
async function selectLocation(location, saveHistory = true) {
  state.currentLocation = location;
  if (saveHistory) {
    addToRecentHistory(location);
  }

  dom.errorBanner.classList.add("hidden");
  dom.loadingBanner.classList.remove("hidden");
  dom.dashboardContent.classList.add("opacity-50", "pointer-events-none");

  try {
    const [data, aqiData] = await Promise.all([
      fetchWeatherForCoords(location.lat, location.lon),
      fetchAirQualityForCoords(location.lat, location.lon)
    ]);
    state.weatherData = data;
    state.airQualityData = aqiData;
	
    state.weatherData = data;
    renderDashboard();
    renderWatchlistCards();
  } catch (err) {
    console.error("Failed to fetch weather:", err);
    dom.errorMessage.textContent = `${location.nameBn}-এর আবহাওয়ার ডেটা লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।`;
    dom.errorBanner.classList.remove("hidden");
  } finally {
    dom.loadingBanner.classList.add("hidden");
    dom.dashboardContent.classList.remove("opacity-50", "pointer-events-none");
  }
}

// ==================== UNIT SWITCHING (°C / °F) ====================
function setTemperatureUnit(unit) {
  state.unit = unit;
  localStorage.setItem(STORAGE_KEYS.UNIT, unit);

  if (unit === "C") {
    dom.btnCelsius.className = "px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-slate-900 transition";
    dom.btnFahrenheit.className = "px-2.5 py-1 rounded-lg text-xs font-bold text-white/80 hover:text-white transition";
  } else {
    dom.btnFahrenheit.className = "px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-slate-900 transition";
    dom.btnCelsius.className = "px-2.5 py-1 rounded-lg text-xs font-bold text-white/80 hover:text-white transition";
  }

  renderDashboard();
  renderWatchlistCards();
}

// ==================== EVENT LISTENERS & INITIALIZATION ====================
function initEventListeners() {
	
	const ambientBtn = document.getElementById("ambientSoundBtn");
  if (ambientBtn) {
    ambientBtn.addEventListener("click", () => AmbientNatureAudio.toggle());
  }
  
  const ambientVolumeSlider = document.getElementById("ambientVolumeSlider");
  if (ambientVolumeSlider) {
    ambientVolumeSlider.addEventListener("input", (e) => {
      AmbientNatureAudio.setVolume(e.target.value);
    });
  }
	
  dom.btnCelsius.addEventListener("click", () => setTemperatureUnit("C"));
  dom.btnFahrenheit.addEventListener("click", () => setTemperatureUnit("F"));

  dom.searchInput.addEventListener("input", (e) => {
    clearTimeout(state.debounceTimer);
    state.debounceTimer = setTimeout(() => {
      handleSearchInput(e.target.value);
    }, 220);
  });

  dom.clearSearchBtn.addEventListener("click", () => {
    dom.searchInput.value = "";
    dom.clearSearchBtn.classList.add("hidden");
    dom.searchDropdown.classList.add("hidden");
    dom.searchInput.focus();
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#searchInput") && !e.target.closest("#searchDropdown")) {
      dom.searchDropdown.classList.add("hidden");
    }
  });

  dom.clearHistoryBtn.addEventListener("click", () => {
    state.recentSearches = [];
    localStorage.removeItem(STORAGE_KEYS.RECENT);
    renderRecentHistory();
  });

  dom.gpsBtn.addEventListener("click", () => detectUserGPSLocation(false));
  dom.refreshCompareGpsBtn.addEventListener("click", () => detectUserGPSLocation(true));

  dom.retryBtn.addEventListener("click", () => selectLocation(state.currentLocation, false));

  dom.toggleWatchlistBtn.addEventListener("click", () => {
    toggleWatchlist(state.currentLocation.id);
  });

  dom.addPackingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addCustomPackingItem(dom.customPackingInput.value);
    dom.customPackingInput.value = "";
  });

  dom.copyChecklistBtn.addEventListener("click", copyTripPlanToClipboard);
  dom.copyGroupInviteBtn.addEventListener("click", copyGroupInviteToClipboard);
  dom.exportPdfBtn.addEventListener("click", exportTripReportAsPDF);

  // Compare Modal Controls (With Full Reset on Close & Open)
  dom.openCompareModalBtn.addEventListener("click", () => {
    resetCompareModal();
    updateCompareOriginUI();
    dom.compareModal.classList.remove("hidden");
  });

  dom.closeCompareModalBtn.addEventListener("click", () => {
    dom.compareModal.classList.add("hidden");
    resetCompareModal();
  });

  dom.compareModal.addEventListener("click", (e) => {
    if (e.target === dom.compareModal) {
      dom.compareModal.classList.add("hidden");
      resetCompareModal();
    }
  });

  dom.runComparisonBtn.addEventListener("click", runTwoCityComparison);
}

// Bootstrap Application
document.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
  renderHotspots();
  renderRecentHistory();
  populateCompareDropdowns();
  updateCompareOriginUI();
  setTemperatureUnit(state.unit);
  selectLocation(state.currentLocation, false);
});

// ==================== REAL CINEMATIC FEEL: LIVING TERRAIN & WEATHER CANVAS ENGINE ====================
const LivingAtmosphere = (() => {
  let canvas, ctx;
  let width = 0, height = 0;
  let animId = null;
  let tick = 0;

  let sceneState = {
    terrain: "plain", // hill | coastal | forest | river | plain
    isDay: true,
    isRaining: false,
    windSpeed: 8
  };

  let stars = [];
  let cloudBanks = [];
  let seagulls = [];
  let fireflies = [];
  let raindrops = [];

  function init() {
    canvas = document.getElementById("livingAtmosphereCanvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");

    resize();
    window.addEventListener("resize", () => {
      resize();
      seedParticles();
    });
    seedParticles();
    if (!animId) animate();
  }

  function resize() {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function seedParticles() {
    // রাতের তারা
    stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * width,
      y: Math.random() * (height * 0.52),
      r: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2
    }));

    // পাহাড়ের ভাঁজে ভেসে যাওয়া ঘন মেঘের সমুদ্র (Cloud Sea Banks)
    cloudBanks = Array.from({ length: 14 }, (_, i) => ({
      x: (width / 7) * i - 100,
      y: height * (0.50 + (i % 4) * 0.085),
      rx: 220 + Math.random() * 240,
      ry: 38 + Math.random() * 35,
      speed: 0.14 + Math.random() * 0.22,
      alpha: 0.12 + Math.random() * 0.12,
      layer: i % 2 // 0 = পেছনের পাহাড়ের ভাঁজে, 1 = সামনের পাহাড়ের ভাঁজে
    }));

    // সমুদ্রের আকাশে উড়ে যাওয়া গাঙচিল (Seagulls)
    seagulls = Array.from({ length: 6 }, (_, i) => ({
      x: Math.random() * width,
      y: height * (0.16 + i * 0.045),
      speed: 0.45 + Math.random() * 0.4,
      size: 6 + Math.random() * 5,
      wingPhase: Math.random() * Math.PI * 2,
      flapSpeed: 0.06 + Math.random() * 0.03
    }));

    // বনের জোনাকি পোকা (Fireflies - আগের মতোই রাখা হয়েছে)
    fireflies = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: height * (0.45 + Math.random() * 0.48),
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.5 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2
    }));

    // বৃষ্টির ফোঁটা
    raindrops = Array.from({ length: 110 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 10 + Math.random() * 14,
      speed: 7 + Math.random() * 6
    }));
  }

  function detectTerrain(location) {
    const id = (location.id || "").toLowerCase();
    const name = `${location.nameBn || ""} ${location.nameEn || ""} ${location.districtBn || ""}`;
    if (
      id.includes("haor") ||
      name.includes("হাওর") ||
      name.includes("টাঙ্গুয়ার") ||
      name.includes("নিকলী") ||
      name.includes("সুনামগঞ্জ") ||
      name.includes("কিশোরগঞ্জ") ||
      name.includes("চাঁদপুর") ||
      name.includes("বরিশাল")
    ) {
      return "river";
    }
    if (location.regionType === "hill") return "hill";
    if (location.regionType === "coastal") return "coastal";
    if (location.regionType === "forest") return "forest";
    return "plain";
  }

  function updateScene(location, weatherData) {
    if (!canvas) init();
    const current = weatherData.current;
    const daily = weatherData.daily;
    const code = current.weather_code;
    const rainProb = daily.precipitation_probability_max?.[0] || 0;
    const isRainCode = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code);

    sceneState = {
      terrain: detectTerrain(location),
      isDay: current.is_day === 1,
      isRaining: isRainCode || rainProb > 50 || (current.precipitation || 0) > 0,
      windSpeed: current.wind_speed_10m || 8
    };
  }

  function drawSkyAndCelestial() {
    const grad = ctx.createLinearGradient(0, 0, 0, height);

    if (sceneState.isRaining) {
      grad.addColorStop(0, "#0f172a");
      grad.addColorStop(0.55, "#1e293b");
      grad.addColorStop(1, "#090d16");
    } else if (sceneState.terrain === "coastal") {
      // কক্সবাজার ও সেন্ট মার্টিনের গভীর সমুদ্রের নীল ও ফিরোজা গ্রেডিয়েন্ট
      if (sceneState.isDay) {
        grad.addColorStop(0, "#0369a1");    // গভীর আকাশী নীল
        grad.addColorStop(0.45, "#0891b2"); // ফিরোজা (Turquoise)
        grad.addColorStop(0.65, "#14b8a6"); // দিগন্তে স্বচ্ছ ফিরোজা আভা
        grad.addColorStop(1, "#042f2e");
      } else {
        grad.addColorStop(0, "#020617");
        grad.addColorStop(0.5, "#082f49");
        grad.addColorStop(1, "#042f2e");
      }
    } else if (sceneState.terrain === "hill") {
      // পাহাড় ও চা-বাগানের কুয়াশাচ্ছন্ন নীলচে-সবুজ (Misty Alpine Teal) আকাশ
      if (sceneState.isDay) {
        grad.addColorStop(0, "#0f293a");    // গভীর আল্পাইন নীল
        grad.addColorStop(0.45, "#115e59"); // কুয়াশাচ্ছন্ন টিল-সবুজ (Misty Alpine Teal)
        grad.addColorStop(0.75, "#134e4a");
        grad.addColorStop(1, "#042f2e");
      } else {
        grad.addColorStop(0, "#020617");
        grad.addColorStop(0.55, "#042f2e");
        grad.addColorStop(1, "#021815");
      }
    } else {
      // সুন্দরবন ও সমতল অঞ্চলের আকাশ
      if (sceneState.isDay) {
        grad.addColorStop(0, "#0f172a");
        grad.addColorStop(0.5, "#1e3a8a");
        grad.addColorStop(1, "#0284c7");
      } else {
        grad.addColorStop(0, "#020617");
        grad.addColorStop(0.6, "#090d16");
        grad.addColorStop(1, "#0f172a");
      }
    }

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // রাতের তারা ও চাঁদ
    if (!sceneState.isDay) {
      stars.forEach((s) => {
        const twinkle = 0.35 + 0.55 * Math.sin(tick * 0.03 + s.phase);
        ctx.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      const moonX = width * 0.8;
      const moonY = height * 0.17;
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 110);
      moonGlow.addColorStop(0, "rgba(254, 249, 195, 0.9)");
      moonGlow.addColorStop(0.25, "rgba(254, 240, 138, 0.25)");
      moonGlow.addColorStop(1, "rgba(254, 240, 138, 0)");
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 110, 0, Math.PI * 2);
      ctx.fill();
    } else if (!sceneState.isRaining) {
      // দিনের নরম সূর্যালোক
      const sunX = width * 0.8;
      const sunY = height * 0.18;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 170);
      sunGlow.addColorStop(0, "rgba(254, 240, 138, 0.65)");
      sunGlow.addColorStop(0.35, "rgba(251, 191, 36, 0.2)");
      sunGlow.addColorStop(1, "rgba(251, 191, 36, 0)");
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 170, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ১. বাস্তবসম্মত পাহাড় ও মেঘের সমুদ্র (Organic Layered Mountain Ridges + Drifting Cloud Sea)
  function drawMistyMountainsTerrain() {
    // দূরের আল্পাইন কুয়াশা আভা
    const horizonMist = ctx.createLinearGradient(0, height * 0.38, 0, height * 0.72);
    horizonMist.addColorStop(0, "rgba(204, 251, 241, 0)");
    horizonMist.addColorStop(0.6, sceneState.isDay ? "rgba(204, 251, 241, 0.14)" : "rgba(153, 246, 228, 0.06)");
    horizonMist.addColorStop(1, "rgba(204, 251, 241, 0)");
    ctx.fillStyle = horizonMist;
    ctx.fillRect(0, height * 0.38, width, height * 0.34);

    // প্রাকৃতিক উঁচু-নিচু পাহাড়ের রিজ (Organic Multi-Harmonic Ridges)
    const ridges = [
      {
        baseY: 0.56,
        scale: 1.0,
        seed: 1.2,
        color: sceneState.isDay ? "rgba(15, 118, 110, 0.45)" : "rgba(17, 94, 89, 0.38)"
      },
      {
        baseY: 0.67,
        scale: 0.85,
        seed: 3.7,
        color: sceneState.isDay ? "rgba(6, 78, 59, 0.68)" : "rgba(6, 46, 38, 0.72)"
      },
      {
        baseY: 0.80,
        scale: 0.7,
        seed: 6.1,
        color: sceneState.isDay ? "rgba(2, 44, 34, 0.88)" : "rgba(2, 20, 18, 0.92)"
      }
    ];

    const renderCloudBanks = (targetLayer) => {
      cloudBanks.forEach((c) => {
        if (c.layer !== targetLayer) return;
        c.x += c.speed * (1 + sceneState.windSpeed * 0.025);
        if (c.x - c.rx > width) c.x = -c.rx;

        const mistGrad = ctx.createRadialGradient(c.x, c.y, 12, c.x, c.y, c.rx);
        const alpha = sceneState.isDay ? c.alpha : c.alpha * 0.55;
        mistGrad.addColorStop(0, `rgba(240, 253, 250, ${alpha})`);
        mistGrad.addColorStop(0.55, `rgba(204, 251, 241, ${alpha * 0.5})`);
        mistGrad.addColorStop(1, "rgba(204, 251, 241, 0)");

        ctx.fillStyle = mistGrad;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, c.rx, c.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    ridges.forEach((ridge, idx) => {
      ctx.fillStyle = ridge.color;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 14) {
        // একাধিক সাইন/কোসাইন তরঙ্গ মিশিয়ে আসল পাহাড়ের চূড়া ও উপত্যকা তৈরি
        const h1 = Math.sin(x * 0.0018 + ridge.seed) * 78 * ridge.scale;
        const h2 = Math.cos(x * 0.0043 - ridge.seed * 1.4) * 38 * ridge.scale;
        const h3 = Math.sin(x * 0.0095 + ridge.seed * 2.1) * 16 * ridge.scale;
        const y = height * ridge.baseY - (h1 + h2 + h3);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // পাহাড়ের স্তরগুলোর মাঝের ভাঁজে ঘন মেঘের সমুদ্র প্রবাহ
      if (idx === 0) renderCloudBanks(0);
      if (idx === 1) renderCloudBanks(1);
    });
  }

  // ২. বাস্তবসম্মত সমুদ্র ও দ্বীপ (White Sea Foam Waves + Shimmering Reflection + Seagulls)
  function drawRealisticOceanTerrain() {
    const horizonY = height * 0.60;

    // আকাশে ধীরে উড়ে যাওয়া গাঙচিল (Seagull Silhouettes)
    ctx.strokeStyle = sceneState.isDay ? "rgba(255, 255, 255, 0.65)" : "rgba(203, 213, 225, 0.35)";
    ctx.lineWidth = 1.6;
    seagulls.forEach((g) => {
      g.x += g.speed;
      if (g.x > width + 30) {
        g.x = -30;
        g.y = height * (0.14 + Math.random() * 0.25);
      }
      const flap = Math.sin(tick * g.flapSpeed + g.wingPhase) * (g.size * 0.55);
      const floatY = g.y + Math.sin(tick * 0.02 + g.wingPhase) * 4;

      ctx.beginPath();
      // বাম ডানা
      ctx.moveTo(g.x - g.size, floatY - flap);
      ctx.quadraticCurveTo(g.x - g.size * 0.45, floatY - g.size * 0.45, g.x, floatY);
      // ডান ডানা
      ctx.quadraticCurveTo(g.x + g.size * 0.45, floatY - g.size * 0.45, g.x + g.size, floatY - flap);
      ctx.stroke();
    });

    // গভীর সমুদ্রের বেস গ্রেডিয়েন্ট
    const seaGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    if (sceneState.isDay) {
      seaGrad.addColorStop(0, "#0284c7");
      seaGrad.addColorStop(0.35, "#0369a1");
      seaGrad.addColorStop(0.75, "#0c4a6e");
      seaGrad.addColorStop(1, "#082f49");
    } else {
      seaGrad.addColorStop(0, "#082f49");
      seaGrad.addColorStop(0.5, "#0f172a");
      seaGrad.addColorStop(1, "#020617");
    }
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    // পানির ওপর সূর্য বা চাঁদের আলোর ঝিলমিল প্রতিফলন (Shimmering Water Reflection)
    const shimmerCenterX = width * 0.80;
    const shimmerRGB = sceneState.isDay ? "254, 240, 138" : "241, 245, 249";
    for (let i = 0; i < 22; i++) {
      const progress = i / 22;
      const y = horizonY + 6 + progress * (height - horizonY - 12);
      const ribbonW = 18 + progress * 110 + Math.sin(tick * 0.07 + i * 1.3) * 18;
      const offsetX = Math.sin(tick * 0.04 + i * 0.9) * (10 + progress * 15);
      const alpha = (1 - progress * 0.65) * (0.22 + 0.14 * Math.sin(tick * 0.08 + i));

      ctx.fillStyle = `rgba(${shimmerRGB}, ${alpha})`;
      ctx.beginPath();
      ctx.ellipse(shimmerCenterX + offsetX, y, ribbonW / 2, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // বহুমাত্রিক আছড়ে পড়া ঢেউ ও সাদা ফেনা (Rolling Waves with White Sea Foam)
    const waveConfigs = [
      { yPct: 0.64, amp: 5, freq: 0.011, speed: 0.022, body: "rgba(14, 116, 144, 0.55)", foamAlpha: 0.25 },
      { yPct: 0.72, amp: 8, freq: 0.014, speed: 0.030, body: "rgba(3, 105, 161, 0.65)", foamAlpha: 0.42 },
      { yPct: 0.81, amp: 11, freq: 0.017, speed: 0.038, body: "rgba(12, 74, 110, 0.80)", foamAlpha: 0.58 },
      { yPct: 0.90, amp: 13, freq: 0.020, speed: 0.046, body: "rgba(7, 46, 73, 0.92)", foamAlpha: 0.75 }
    ];

    waveConfigs.forEach((w, idx) => {
      const surge = Math.sin(tick * w.speed + idx) * 6; // ঢেউ তীরে আছড়ে পড়ার ওঠানামা
      const points = [];

      for (let x = 0; x <= width + 20; x += 16) {
        const y =
          height * w.yPct +
          surge +
          Math.sin(x * w.freq + tick * w.speed + idx * 1.5) * w.amp +
          Math.cos(x * w.freq * 1.9 - tick * w.speed * 0.8) * (w.amp * 0.35);
        points.push({ x, y });
      }

      // ঢেউয়ের নীল জলরাশি
      ctx.fillStyle = w.body;
      ctx.beginPath();
      ctx.moveTo(0, height);
      points.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // ঢেউয়ের শীর্ষে সাদা ফেনার রেখা (White Sea Foam Crest)
      ctx.strokeStyle = `rgba(255, 255, 255, ${w.foamAlpha})`;
      ctx.lineWidth = idx >= 2 ? 2.4 : 1.5;
      ctx.beginPath();
      points.forEach((p, pIdx) => {
        if (pIdx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();

      // ফেনার বুদবুদ ও ঝিলিক (Sea Foam Sparkles)
      if (idx >= 1) {
        ctx.fillStyle = `rgba(240, 249, 255, ${w.foamAlpha * 0.75})`;
        for (let pIdx = 0; pIdx < points.length; pIdx += 4) {
          const p = points[pIdx];
          const foamRadius = 1.2 + Math.abs(Math.sin(tick * 0.05 + pIdx + idx)) * 2.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y + 2.5, foamRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
  }

  // ৩. সুন্দরবন ও ম্যানগ্রোভ থিম (আগের মতোই রাখা হয়েছে)
  function drawForestTerrain() {
    ctx.fillStyle = sceneState.isDay ? "rgba(6, 78, 59, 0.6)" : "rgba(2, 24, 18, 0.88)";
    const treeSpacing = 42;
    for (let x = -20; x <= width + 40; x += treeSpacing) {
      const sway = Math.sin(tick * 0.02 + x) * (2 + sceneState.windSpeed * 0.12);
      const treeH = 120 + ((x * 17) % 90);
      ctx.beginPath();
      ctx.moveTo(x - 24, height);
      ctx.lineTo(x + sway, height - treeH);
      ctx.lineTo(x + 24, height);
      ctx.closePath();
      ctx.fill();
    }

    fireflies.forEach((f) => {
      f.x += f.vx;
      f.y += f.vy + Math.sin(tick * 0.03 + f.phase) * 0.15;
      if (f.x < 0) f.x = width;
      if (f.x > width) f.x = 0;
      if (f.y < height * 0.42) f.y = height * 0.92;
      if (f.y > height * 0.95) f.y = height * 0.45;

      const glowAlpha = (sceneState.isDay ? 0.25 : 0.75) * (0.4 + 0.6 * Math.sin(tick * 0.05 + f.phase));
      const g = ctx.createRadialGradient(f.x, f.y, 0.5, f.x, f.y, f.r * 5);
      g.addColorStop(0, `rgba(190, 242, 100, ${glowAlpha})`);
      g.addColorStop(1, "rgba(190, 242, 100, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // ৪. হাওর ও নদী থিম
  function drawRiverHaorTerrain() {
    const waterTop = height * 0.66;
    const waterGrad = ctx.createLinearGradient(0, waterTop, 0, height);
    waterGrad.addColorStop(0, sceneState.isDay ? "rgba(14, 165, 233, 0.38)" : "rgba(15, 23, 42, 0.75)");
    waterGrad.addColorStop(1, "rgba(2, 6, 23, 0.92)");
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, waterTop, width, height - waterTop);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.10)";
    ctx.lineWidth = 1.2;
    for (let row = 0; row < 10; row++) {
      const yBase = waterTop + row * ((height - waterTop) / 10);
      ctx.beginPath();
      for (let x = 0; x <= width; x += 25) {
        const y = yBase + Math.sin(x * 0.015 + tick * 0.025 + row) * 3;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  function drawRainParticles() {
    if (!sceneState.isRaining) return;
    ctx.strokeStyle = "rgba(186, 230, 253, 0.28)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    raindrops.forEach((r) => {
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - 2.5, r.y + r.len);
      r.y += r.speed;
      r.x -= 1.2;
      if (r.y > height) {
        r.y = -r.len;
        r.x = Math.random() * width;
      }
    });
    ctx.stroke();
  }

  function animate() {
    tick++;
    ctx.clearRect(0, 0, width, height);

    drawSkyAndCelestial();

    if (sceneState.terrain === "hill") drawMistyMountainsTerrain();
    else if (sceneState.terrain === "coastal") drawRealisticOceanTerrain();
    else if (sceneState.terrain === "forest") drawForestTerrain();
    else if (sceneState.terrain === "river") drawRiverHaorTerrain();
    else drawMistyMountainsTerrain();

    drawRainParticles();
    animId = requestAnimationFrame(animate);
  }

  return { init, updateScene };
})();




// ==================== REALISTIC NATURE AUDIO ENGINE (SMART VOLUME SLIDER + MEMORY) ====================
const AmbientNatureAudio = (() => {
  let audioEl = null;
  let audioCtx = null;
  let synthMasterGain = null;
  let activeNodes = [];
  let birdTimer = null;
  let fadeTimer = null;
  let isPlaying = false;
  let currentMode = "hill"; // beach | hill | forest | water | city

  // ইউজার স্লাইডার নাড়ালে তার পছন্দের ভলিউম সেভ থাকবে (null থাকলে থিমের ডিফল্ট মৃদু ভলিউম চলবে)
  let userCustomVolume = null;

  const THEME_VOLUMES = {
    forest: 0.25,
    hill: 0.15,
    beach: 0.12,
    water: 0.15,
    city: 0.15
  };

  const NATURE_TRACKS = {
    beach: {
      label: "সমুদ্রের মৃদু ঢেউ",
      localFile: "sounds/ocean.mp3"
    },
    hill: {
      label: "হালকা পাহাড়ি বাতাস",
      localFile: "sounds/hill.mp3"
    },
    forest: {
      label: "বনের পাখির কিচিরমিচির",
      localFile: "sounds/forest.mp3"
    },
    water: {
      label: "হাওর ও নদীর শান্ত আবহ",
      localFile: "sounds/hill.mp3"
    },
    city: {
      label: "শান্ত প্রকৃতির আবহ",
      localFile: "sounds/hill.mp3"
    }
  };

  function getTargetVolume(mode) {
    if (userCustomVolume !== null) {
      return userCustomVolume;
    }
    return THEME_VOLUMES[mode] ?? 0.15;
  }

  function syncSliderUI(vol) {
    const sliderEl = document.getElementById("ambientVolumeSlider");
    if (sliderEl && Math.abs(parseFloat(sliderEl.value) - vol) > 0.005) {
      sliderEl.value = vol.toFixed(2);
    }
  }

  function updateButtonUI(active, label = "") {
    const iconEl = document.getElementById("ambientSoundIcon");
    const textEl = document.getElementById("ambientSoundText");
    const pillEl = document.getElementById("ambientControlPill");
    const sliderWrap = document.getElementById("ambientVolumeWrapper");

    if (active) {
      const activeVol = getTargetVolume(currentMode);
      // ভলিউম একদম 0-তে নামালে মিউট (🔇) আইকন দেখাবে, বাড়ালে 🔊 দেখাবে
      if (iconEl) iconEl.textContent = activeVol <= 0.001 ? "🔇" : "🔊";
      if (textEl) textEl.textContent = label || "প্রকৃতির শব্দ চালু";
      if (pillEl) {
        pillEl.classList.add("bg-emerald-500/25", "border-emerald-400/50");
      }
      if (sliderWrap) {
        sliderWrap.classList.remove("hidden");
        sliderWrap.classList.add("flex");
      }
      syncSliderUI(activeVol);
    } else {
      if (iconEl) iconEl.textContent = "🔇";
      if (textEl) textEl.textContent = "প্রকৃতির শব্দ";
      if (pillEl) {
        pillEl.classList.remove("bg-emerald-500/25", "border-emerald-400/50");
      }
      if (sliderWrap) {
        sliderWrap.classList.add("hidden");
        sliderWrap.classList.remove("flex");
      }
    }
  }

  // স্লাইডার নাড়ালে রিয়েল-টাইমে ভলিউম পরিবর্তন ও মেমোরিতে সেভ করা
  function setVolume(newVol) {
    const clamped = Math.max(0, Math.min(1, parseFloat(newVol) || 0));
    userCustomVolume = clamped;

    clearInterval(fadeTimer);

    // ১. HTML5 Audio চললে তার ভলিউম রিয়েল-টাইমে আপডেট
    if (audioEl && !audioEl.paused) {
      audioEl.volume = clamped;
    }

    // ২. Bio-Acoustic Synth চললে তার GainNode রিয়েল-টাইমে আপডেট
    if (synthMasterGain && audioCtx) {
      const now = audioCtx.currentTime;
      synthMasterGain.gain.cancelScheduledValues(now);
      synthMasterGain.gain.setTargetAtTime(Math.max(0.0001, clamped), now, 0.04);
    }

    // ভলিউম 0 হলে আইকন 🔇 হবে, অন্যথায় 🔊
    const iconEl = document.getElementById("ambientSoundIcon");
    if (iconEl && isPlaying) {
      iconEl.textContent = clamped <= 0.001 ? "🔇" : "🔊";
    }
  }

  function stopSynth() {
    clearInterval(birdTimer);
    birdTimer = null;
    synthMasterGain = null;
    activeNodes.forEach((node) => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (_) {}
    });
    activeNodes = [];
  }

  function stopAudio() {
    clearInterval(fadeTimer);
    stopSynth();
    if (audioEl) {
      audioEl.onerror = null;
      audioEl.ontimeupdate = null;
      audioEl.pause();
      audioEl.removeAttribute("src");
      audioEl.load();
    }
    isPlaying = false;
    updateButtonUI(false);
  }

  function fadeInHtmlAudio(mode, durationMs = 1400) {
    if (!audioEl) return;
    clearInterval(fadeTimer);
    const maxVol = getTargetVolume(mode);
    if (maxVol <= 0.001) {
      audioEl.volume = 0;
      return;
    }

    audioEl.volume = Math.min(0.01, maxVol);
    const steps = 20;
    const stepTime = durationMs / steps;
    const volIncrement = (maxVol - audioEl.volume) / steps;

    fadeTimer = setInterval(() => {
      if (!audioEl || !isPlaying) {
        clearInterval(fadeTimer);
        return;
      }
      const currentTarget = getTargetVolume(currentMode);
      if (audioEl.volume + volIncrement >= currentTarget) {
        audioEl.volume = currentTarget;
        clearInterval(fadeTimer);
      } else {
        audioEl.volume = Math.min(currentTarget, audioEl.volume + volIncrement);
      }
    }, stepTime);
  }

  function handleSeamlessLoopCrossfade() {
    if (!audioEl || !isPlaying || !audioEl.duration || isNaN(audioEl.duration)) return;
    const maxVol = getTargetVolume(currentMode);
    if (maxVol <= 0.001) {
      audioEl.volume = 0;
      return;
    }

    const fadeWindow = 1.8;
    const currentTime = audioEl.currentTime;
    const remaining = audioEl.duration - currentTime;

    if (remaining <= fadeWindow && remaining >= 0) {
      clearInterval(fadeTimer);
      const ratio = Math.max(0.02, remaining / fadeWindow);
      audioEl.volume = Math.min(maxVol, maxVol * ratio);
    } else if (currentTime < fadeWindow && audioEl.volume < maxVol) {
      const ratio = Math.min(1, Math.max(0.05, currentTime / fadeWindow));
      audioEl.volume = Math.min(maxVol, maxVol * ratio);
    } else if (Math.abs(audioEl.volume - maxVol) > 0.01) {
      audioEl.volume = maxVol;
    }
  }

  function triggerBirdChirp(ctx, destination) {
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const birdStyle = Math.floor(Math.random() * 3);

    if (birdStyle === 0) {
      const notes = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < notes; i++) {
        const start = now + i * (0.11 + Math.random() * 0.05);
        const duration = 0.07 + Math.random() * 0.04;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        const f1 = 2600 + Math.random() * 1200;
        osc.frequency.setValueAtTime(f1, start);
        osc.frequency.exponentialRampToValueAtTime(f1 * 1.32, start + duration * 0.55);
        osc.frequency.exponentialRampToValueAtTime(f1 * 0.9, start + duration);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.075, start + duration * 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(destination);
        osc.start(start);
        osc.stop(start + duration + 0.02);
      }
    } else if (birdStyle === 1) {
      const whistleNotes = [1900, 2400, 2150, 2750];
      whistleNotes.forEach((freq, idx) => {
        const start = now + idx * 0.16;
        const duration = 0.13;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.12, start + duration);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.055, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(destination);
        osc.start(start);
        osc.stop(start + duration + 0.02);
      });
    } else {
      for (let i = 0; i < 2; i++) {
        const start = now + i * 0.22;
        const duration = 0.11;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        const base = 3100 + Math.random() * 800;
        osc.frequency.setValueAtTime(base * 1.2, start);
        osc.frequency.exponentialRampToValueAtTime(base * 0.85, start + duration);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.06, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(destination);
        osc.start(start);
        osc.stop(start + duration + 0.02);
      }
    }
  }

  function startRealisticBioSynth(mode) {
    stopSynth();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const maxVol = getTargetVolume(mode);

    synthMasterGain = audioCtx.createGain();
    synthMasterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    synthMasterGain.gain.linearRampToValueAtTime(Math.max(0.0001, maxVol), audioCtx.currentTime + 1.4);
    synthMasterGain.connect(audioCtx.destination);
    activeNodes.push(synthMasterGain);

    const bufferSize = audioCtx.sampleRate * 5;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const out = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    const bgNoiseGain = audioCtx.createGain();
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();

    if (mode === "beach") {
      filter.type = "lowpass";
      filter.frequency.value = 340;
      bgNoiseGain.gain.value = 0.9;
      lfo.type = "sine";
      lfo.frequency.value = 0.12;
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
    } else if (mode === "forest") {
      bgNoiseGain.gain.value = 0;

      triggerBirdChirp(audioCtx, synthMasterGain);
      setTimeout(() => {
        if (isPlaying && currentMode === "forest") triggerBirdChirp(audioCtx, synthMasterGain);
      }, 650);

      birdTimer = setInterval(() => {
        if (isPlaying && currentMode === "forest") {
          triggerBirdChirp(audioCtx, synthMasterGain);
          if (Math.random() > 0.35) {
            setTimeout(() => {
              if (isPlaying && currentMode === "forest") triggerBirdChirp(audioCtx, synthMasterGain);
            }, 450 + Math.random() * 500);
          }
        }
      }, 1600);
    } else {
      filter.type = "lowpass";
      filter.frequency.value = 250;
      bgNoiseGain.gain.value = 0.75;
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 85;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      if (mode === "hill") {
        setTimeout(() => {
          if (isPlaying && currentMode === "hill") triggerBirdChirp(audioCtx, synthMasterGain);
        }, 1500);
        birdTimer = setInterval(() => {
          if (isPlaying && currentMode === "hill") {
            triggerBirdChirp(audioCtx, synthMasterGain);
          }
        }, 6500);
      }
    }

    noise.connect(filter);
    filter.connect(bgNoiseGain);
    bgNoiseGain.connect(synthMasterGain);

    noise.start();
    lfo.start();
    activeNodes.push(noise, lfo, filter, bgNoiseGain, lfoGain);

    const track = NATURE_TRACKS[mode] || NATURE_TRACKS.hill;
    isPlaying = true;
    updateButtonUI(true, track.label);
  }

  function playTrack(mode) {
    stopSynth();
    const track = NATURE_TRACKS[mode] || NATURE_TRACKS.hill;

    if (!audioEl) {
      audioEl = new Audio();
      audioEl.loop = true;
    }

    audioEl.onerror = null;
    audioEl.ontimeupdate = handleSeamlessLoopCrossfade;
    audioEl.pause();
    audioEl.src = track.localFile;
    audioEl.volume = 0.01;

    audioEl.onerror = () => {
      startRealisticBioSynth(mode);
    };

    const playPromise = audioEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isPlaying = true;
          updateButtonUI(true, track.label);
          fadeInHtmlAudio(mode, 1400);
        })
        .catch(() => {
          startRealisticBioSynth(mode);
        });
    } else {
      startRealisticBioSynth(mode);
    }
  }

  function toggle() {
    if (isPlaying) {
      stopAudio();
    } else {
      playTrack(currentMode);
    }
  }

  function setLocationEnvironment(location) {
    const id = (location.id || "").toLowerCase();
    const name = `${location.nameBn || ""} ${location.nameEn || ""} ${location.districtBn || ""}`;

    if (location.regionType === "coastal") {
      currentMode = "beach";
    } else if (location.regionType === "forest") {
      currentMode = "forest";
    } else if (location.regionType === "hill") {
      currentMode = "hill";
    } else if (
      id.includes("haor") ||
      name.includes("হাওর") ||
      name.includes("টাঙ্গুয়ার") ||
      name.includes("নিকলী") ||
      name.includes("সুনামগঞ্জ")
    ) {
      currentMode = "water";
    } else {
      currentMode = "city";
    }

    if (isPlaying) {
      playTrack(currentMode);
    }
  }

  return { toggle, setLocationEnvironment, setVolume };
})();


// ==================== CRASH-PROOF VISUAL, SCROLL REVEAL, 3D TILT & MICRO-ANIMATION ENGINE ====================
const SpatialHUD = (() => {
  let initialized = false;
  let scrollObserver = null;

  function initScrollControls() {
    const progressBar = document.getElementById("scrollProgressBar");
    const backToTopBtn = document.getElementById("backToTopBtn");

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

        if (progressBar) progressBar.style.width = `${scrollPct}%`;
        if (backToTopBtn) {
          if (scrollTop > 280) backToTopBtn.classList.add("show");
          else backToTopBtn.classList.remove("show");
        }
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initScrollCascadeObserver() {
    const cards = document.querySelectorAll("main .glass-card");

    if (!scrollObserver && "IntersectionObserver" in window) {
      scrollObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
      );
    }

    cards.forEach((card, idx) => {
      card.classList.add("scroll-reveal-card");
      card.style.transitionDelay = `${Math.min(idx * 65, 320)}ms`;
      if (scrollObserver) scrollObserver.observe(card);
      else card.classList.add("is-visible");
    });
  }

  function replayCardCascade() {
    const cards = document.querySelectorAll("main .glass-card");
    cards.forEach((card, idx) => {
      card.classList.remove("is-visible");
      card.style.transitionDelay = `${idx * 65}ms`;
      void card.offsetWidth;
      requestAnimationFrame(() => {
        card.classList.add("is-visible");
      });
      setTimeout(() => {
        card.style.transitionDelay = "0ms";
      }, 750 + idx * 65);
    });
  }

  function init3DCardTilt() {
    const cards = document.querySelectorAll("main .glass-card");
    cards.forEach((card) => {
      if (card._tiltBound) return;
      card._tiltBound = true;

      card.addEventListener("mousemove", (e) => {
        if (!card.classList.contains("is-visible")) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -3.2;
        const rotateY = ((x - centerX) / centerX) * 3.2;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }



function injectCardMicroAnimations() {
    const allCards = Array.from(document.querySelectorAll("main .glass-card"));

    // পুরনো কোনো কর্নার ব্যাজ থাকলে রিমুভ করা
    document.querySelectorAll(".card-thematic-badge").forEach((el) => el.remove());

    function findCardByKeywords(keywords) {
      return allCards.find((card) => {
        const headingText = (card.querySelector("h1, h2, h3, h4")?.textContent || "").toLowerCase();
        const fullText = (card.textContent || "").slice(0, 240).toLowerCase();
        return keywords.some((kw) => headingText.includes(kw) || fullText.includes(kw));
      });
    }

    // কার্ডের ব্যাকগ্রাউন্ডে স্বচ্ছ অ্যাম্বিয়েন্ট লেয়ার বসানোর হেল্পার (z-index: 0, opacity: 0.16)
    function attachAmbientLayer(card, layerClass, innerHTML) {
      if (!card || card.querySelector(`.${layerClass}`)) return;
      const layer = document.createElement("div");
      layer.className = `card-ambient-layer ${layerClass}`;
      layer.setAttribute("aria-hidden", "true");
      layer.innerHTML = innerHTML;
      card.prepend(layer);
    }

    // ১. হিরো ওয়েদার কার্ড: হালকা ভাসমান আবহাওয়া পার্টিকেল
    const heroCard = allCards[0];
    if (heroCard && !heroCard.querySelector(".hero-weather-particle")) {
      for (let i = 0; i < 6; i++) {
        const p = document.createElement("span");
        p.className = "hero-weather-particle";
        const size = 14 + i * 6;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.top = `${15 + i * 13}%`;
        p.style.left = `${8 + i * 14}%`;
        p.style.setProperty("--p-dur", `${(6 + i * 0.7).toFixed(1)}s`);
        p.style.animationDelay = `${i * 0.8}s`;
        heroCard.prepend(p);
      }
    }

    // ২. স্মার্ট প্যাকিং চেকলিস্ট কার্ড: বড় ব্যাকপ্যাক (🎒) ও চারপাশে ভাসমান ট্র্যাভেল আইকন
    const packingCard = findCardByKeywords(["প্যাকিং", "packing", "চেকলিস্ট"]);
    attachAmbientLayer(
      packingCard,
      "ambient-packing-layer",
      `
      <div class="ambient-packing-scene">
        <span class="ambient-bag-center">🎒</span>
        <span class="ambient-orbit-gear" style="--tx:-58px; --ty:-38px; --orb-delay:0s;">💸</span>
        <span class="ambient-orbit-gear" style="--tx:58px; --ty:-34px; --orb-delay:1.4s;">👟</span>
        <span class="ambient-orbit-gear" style="--tx:-54px; --ty:42px; --orb-delay:2.8s;">🧥</span>
        <span class="ambient-orbit-gear" style="--tx:56px; --ty:40px; --orb-delay:4.2s;">🪪</span>
      </div>
      `
    );

    // ৩. ফটোগ্রাফার্স গাইড কার্ড: বড় ক্যামেরা সিলুয়েট (📸) ও মৃদু সাদা ফ্ল্যাশ সুইপ
    const photoCard = findCardByKeywords(["ফটোগ্রাফ", "photographer", "গোল্ডেন আওয়ার", "golden hour"]);
    attachAmbientLayer(
      photoCard,
      "ambient-photo-layer",
      `
      <div class="ambient-card-flash-sweep"></div>
      <span class="ambient-camera-silhouette">📸</span>
      `
    );

    // ৪. SOS হেল্পলাইন ও নেটওয়ার্ক গাইড কার্ড: বড় নেটওয়ার্ক টাওয়ার (📡), সিগন্যাল ওয়েভ ও ফোন (📞)
    const sosCard = findCardByKeywords(["sos", "হেল্পলাইন", "জরুরি", "নেটওয়ার্ক", "network"]);
    attachAmbientLayer(
      sosCard,
      "ambient-sos-layer",
      `
      <div class="ambient-sos-scene">
        <span class="ambient-ringing-phone">📞</span>
        <div class="ambient-tower-hub">
          <span class="ambient-radar-circle"></span>
          <span class="ambient-radar-circle"></span>
          <span class="ambient-radar-circle"></span>
          <span>📡</span>
        </div>
      </div>
      `
    );

    // ৫. স্মার্ট ট্র্যাভেল অ্যাডভাইজার কার্ড: ব্যাকগ্রাউন্ডে ধীরে ঘূর্ণায়মান বড় কম্পাস (🧭)
    const scoreEl = document.getElementById("travelScoreValue");
    const advisorCard = scoreEl
      ? scoreEl.closest(".glass-card")
      : findCardByKeywords(["অ্যাডভাইজার", "advisor", "suitability", "ভ্রমণ উপযোগিতা"]);
    attachAmbientLayer(
      advisorCard,
      "ambient-advisor-layer",
      `<span class="ambient-big-compass">🧭</span>`
    );

    // ৬. ভিজ্যুয়াল ফোরকাস্ট ও ট্রেন্ড গ্রাফ কার্ড: গ্রাফের পেছনে ভেসে চলা মেঘ ও সূর্যের আভা (⛅)
    const forecastCanvas = document.querySelector("main canvas");
    const forecastCard = forecastCanvas
      ? forecastCanvas.closest(".glass-card")
      : findCardByKeywords(["ফোরকাস্ট", "forecast", "ট্রেন্ড", "পূর্বাভাস"]);
    attachAmbientLayer(
      forecastCard,
      "ambient-forecast-layer",
      `
      <div class="ambient-forecast-sky">
        <span>⛅</span>
        <span style="font-size: 3.8rem; opacity: 0.75;">☁️</span>
      </div>
      `
    );
  }

  
  
  // DOM টেক্সট থেকেই সরাসরি সংখ্যা পড়ে স্মুথ কাউন্ট-আপ (বাইরের কোনো state/dom ভেরিয়েবলের ওপর নির্ভরশীল নয়)
  function parseAndAnimateElement(el, suffix = "", duration = 700) {
    if (!el) return;
    const rawText = el.textContent || "";
    const engDigits = rawText.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
    const match = engDigits.match(/-?\d+/);
    if (!match) return;

    const targetValue = parseInt(match[0], 10);
    if (isNaN(targetValue)) return;

    if (el._countAnimId) cancelAnimationFrame(el._countAnimId);
    const startValue = typeof el._lastNumericVal === "number" ? el._lastNumericVal : 0;
    el._lastNumericVal = targetValue;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.round(startValue + (targetValue - startValue) * eased);

      const bnStr = current.toString().replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
      el.textContent = `${bnStr}${suffix}`;

      if (progress < 1) {
        el._countAnimId = requestAnimationFrame(step);
      } else {
        const finalBn = targetValue.toString().replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
        el.textContent = `${finalBn}${suffix}`;
        el._countAnimId = null;
      }
    }

    el._countAnimId = requestAnimationFrame(step);
  }

  function runTelemetryCounters() {
    const tempEl = document.getElementById("currentTemp");
    if (tempEl) parseAndAnimateElement(tempEl, "°", 700);

    const aqiEl = document.getElementById("aqiValue");
    if (aqiEl) parseAndAnimateElement(aqiEl, "", 750);

    const scoreEl = document.getElementById("travelScoreNumber");
    if (scoreEl) {
      const hasSlash = (scoreEl.textContent || "").includes("/");
      parseAndAnimateElement(scoreEl, hasSlash ? "" : "", 800);
    }
  }

  function refreshHUD() {
    try {
      if (!initialized) {
        initialized = true;
        initScrollControls();
        initScrollCascadeObserver();
      }
      init3DCardTilt();
      injectCardMicroAnimations();
      replayCardCascade();
      runTelemetryCounters();
    } catch (err) {
      console.warn("SpatialHUD safe guard:", err);
    }
  }

  return { refreshHUD, runTelemetryCounters };
})();
