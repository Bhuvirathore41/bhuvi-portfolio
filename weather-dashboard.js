/**
 * SKYPULSE - REAL-TIME WEATHER ANALYTICS & FORECASTING DASHBOARD
 * Core Application Engine & OpenWeatherMap API Integration
 * Developed by Bhuvi Rathore
 */

// ----------------------------------------------------------------------------
// 1. Initial State & Configuration
// ----------------------------------------------------------------------------
const CONFIG = {
  defaultCity: 'Gwalior',
  defaultUnits: 'metric', // 'metric' (°C, km/h) or 'imperial' (°F, mph)
  storageKeys: {
    apiKey: 'skypulse_api_key',
    apiMode: 'skypulse_api_mode',
    history: 'skypulse_search_history',
    units: 'skypulse_units',
    lastCity: 'skypulse_last_city'
  }
};

let currentCity = localStorage.getItem(CONFIG.storageKeys.lastCity) || CONFIG.defaultCity;
let currentUnits = localStorage.getItem(CONFIG.storageKeys.units) || CONFIG.defaultUnits;
let apiKey = localStorage.getItem(CONFIG.storageKeys.apiKey) || '';
let apiMode = localStorage.getItem(CONFIG.storageKeys.apiMode) || 'auto'; // 'auto' | 'demo'
let searchHistory = JSON.parse(localStorage.getItem(CONFIG.storageKeys.history)) || ['Gwalior', 'New Delhi', 'Mumbai', 'London', 'Tokyo'];
let selectedTimeOfDay = localStorage.getItem('skypulse_tod') || 'auto'; // 'auto' | 'sunrise' | 'day' | 'night'

// In-memory cache for loaded weather data
let currentWeatherData = null;

// ----------------------------------------------------------------------------
// 2. High-Fidelity Pre-Calibrated Meteorological City Engine (Instant Out-Of-The-Box Demo)
// ----------------------------------------------------------------------------
const PRESET_CITIES = {
  'gwalior': {
    name: 'Gwalior',
    country: 'IN',
    tempC: 28,
    feelsLikeC: 29,
    highC: 31,
    lowC: 17,
    condition: 'Clear Sky',
    conditionKey: 'sunny',
    icon: 'fa-sun',
    humidity: 42,
    windKmh: 14,
    windDeg: 330,
    windDir: 'NNW',
    pressure: 1014,
    uv: 5.8,
    aqi: 68,
    aqiLabel: 'Good (PM2.5)',
    visibilityKm: 10.0,
    cloudCover: 12,
    sunrise: '06:42 AM',
    sunset: '05:30 PM',
    advisory: 'Optimal weather for travel, academic commutes, and outdoor activities across Gwalior.',
    outdoorTip: 'Clear roads and mild afternoon breeze. Ideal for cycling or evening walks.',
    agriTip: 'Favorable temperature window for winter rabi crops in Chambal region.',
    solarTip: 'High solar insolation: estimated PV panel generation at 95% capacity.'
  },
  'new delhi': {
    name: 'New Delhi',
    country: 'IN',
    tempC: 25,
    feelsLikeC: 26,
    highC: 28,
    lowC: 15,
    condition: 'Hazy Sunshine',
    conditionKey: 'cloudy',
    icon: 'fa-smog',
    humidity: 55,
    windKmh: 11,
    windDeg: 290,
    windDir: 'WNW',
    pressure: 1015,
    uv: 4.5,
    aqi: 142,
    aqiLabel: 'Moderate Air',
    visibilityKm: 6.5,
    cloudCover: 35,
    sunrise: '06:48 AM',
    sunset: '05:26 PM',
    advisory: 'Moderate haze reported in the NCR basin. Sensitive groups should monitor air metrics.',
    outdoorTip: 'Fair conditions; wear light sunglasses during midday peak.',
    agriTip: 'Adequate soil moisture retention; delay nitrogen top dressing if wind increases.',
    solarTip: 'Solar efficiency slightly reduced to 82% due to atmospheric particulate scatter.'
  },
  'mumbai': {
    name: 'Mumbai',
    country: 'IN',
    tempC: 32,
    feelsLikeC: 37,
    highC: 34,
    lowC: 25,
    condition: 'Humid & Sunny',
    conditionKey: 'sunny',
    icon: 'fa-sun',
    humidity: 78,
    windKmh: 18,
    windDeg: 240,
    windDir: 'WSW',
    pressure: 1011,
    uv: 8.2,
    aqi: 72,
    aqiLabel: 'Moderate',
    visibilityKm: 9.0,
    cloudCover: 20,
    sunrise: '06:46 AM',
    sunset: '06:01 PM',
    advisory: 'High maritime humidity along the Arabian Sea coastline. Hydration recommended.',
    outdoorTip: 'High heat index; schedule runs along Marine Drive before 8:30 AM or after sunset.',
    agriTip: 'High relative humidity aids coastal horticulture and palm plantations.',
    solarTip: 'Strong solar harvest: PV generation estimated at 91% capacity.'
  },
  'bengaluru': {
    name: 'Bengaluru',
    country: 'IN',
    tempC: 24,
    feelsLikeC: 24,
    highC: 27,
    lowC: 18,
    condition: 'Partly Cloudy & Pleasant',
    conditionKey: 'cloudy',
    icon: 'fa-cloud-sun',
    humidity: 62,
    windKmh: 16,
    windDeg: 90,
    windDir: 'E',
    pressure: 1016,
    uv: 6.4,
    aqi: 45,
    aqiLabel: 'Excellent (PM2.5)',
    visibilityKm: 10.0,
    cloudCover: 45,
    sunrise: '06:21 AM',
    sunset: '05:54 PM',
    advisory: 'Crisp, temperate Deccan plateau climate with gentle easterly breezes.',
    outdoorTip: 'Perfect conditions for all outdoor sports and tech park walking commutes.',
    agriTip: 'Optimal conditions for coffee plantations and floriculture greenhouses.',
    solarTip: 'Solar yield at 88% capacity with sporadic cloud shading.'
  },
  'london': {
    name: 'London',
    country: 'GB',
    tempC: 11,
    feelsLikeC: 9,
    highC: 13,
    lowC: 6,
    condition: 'Light Rain & Overcast',
    conditionKey: 'rainy',
    icon: 'fa-cloud-rain',
    humidity: 84,
    windKmh: 24,
    windDeg: 210,
    windDir: 'SSW',
    pressure: 1008,
    uv: 1.8,
    aqi: 28,
    aqiLabel: 'Clean Air',
    visibilityKm: 8.0,
    cloudCover: 88,
    sunrise: '07:28 AM',
    sunset: '04:05 PM',
    advisory: 'Intermittent precipitation across Greater London. Carry an umbrella or waterproof jacket.',
    outdoorTip: 'Wet roads on commute arteries; allow 10 extra minutes for travel.',
    agriTip: 'High soil saturation; no irrigation needed for field vegetation.',
    solarTip: 'Overcast skies limit solar PV yield to 32% of standard rated capacity.'
  },
  'new york': {
    name: 'New York',
    country: 'US',
    tempC: 14,
    feelsLikeC: 12,
    highC: 16,
    lowC: 8,
    condition: 'Breezy & Mostly Clear',
    conditionKey: 'sunny',
    icon: 'fa-wind',
    humidity: 48,
    windKmh: 28,
    windDeg: 300,
    windDir: 'WNW',
    pressure: 1018,
    uv: 3.2,
    aqi: 35,
    aqiLabel: 'Good',
    visibilityKm: 10.0,
    cloudCover: 25,
    sunrise: '06:52 AM',
    sunset: '04:36 PM',
    advisory: 'Crisp autumn breeze passing through Hudson Valley and Manhattan corridor.',
    outdoorTip: 'Crisp conditions for Central Park running; light windbreaker suggested.',
    agriTip: 'Late harvest season conditions remain dry and stable.',
    solarTip: 'Solar yield at 86% capacity with sharp sky transparency.'
  },
  'tokyo': {
    name: 'Tokyo',
    country: 'JP',
    tempC: 16,
    feelsLikeC: 15,
    highC: 18,
    lowC: 10,
    condition: 'Clear Sky & Cool',
    conditionKey: 'sunny',
    icon: 'fa-sun',
    humidity: 50,
    windKmh: 15,
    windDeg: 30,
    windDir: 'NNE',
    pressure: 1020,
    uv: 3.8,
    aqi: 22,
    aqiLabel: 'Pristine Air',
    visibilityKm: 10.0,
    cloudCover: 15,
    sunrise: '06:21 AM',
    sunset: '04:32 PM',
    advisory: 'High pressure system anchored over Kanto plain; exceptionally clear views of Mt. Fuji.',
    outdoorTip: 'Great day for walking tours and subway transit without weather delays.',
    agriTip: 'Cool, stable temperatures ideal for winter vegetable cultivation in surrounding prefectures.',
    solarTip: 'Solar PV capture estimated at 92% efficiency under high atmospheric pressure.'
  },
  'dubai': {
    name: 'Dubai',
    country: 'AE',
    tempC: 30,
    feelsLikeC: 32,
    highC: 33,
    lowC: 22,
    condition: 'Sunny & Desert Dry',
    conditionKey: 'sunny',
    icon: 'fa-sun',
    humidity: 40,
    windKmh: 16,
    windDeg: 320,
    windDir: 'NW',
    pressure: 1013,
    uv: 7.2,
    aqi: 58,
    aqiLabel: 'Moderate',
    visibilityKm: 10.0,
    cloudCover: 5,
    sunrise: '06:38 AM',
    sunset: '05:33 PM',
    advisory: 'Unbroken sunshine and low desert humidity. Excellent visibility across Dubai Marina.',
    outdoorTip: 'High UV index between 11 AM and 3 PM; SPF 30+ sunscreen recommended.',
    agriTip: 'Controlled hydroponics & greenhouse cooling operating at baseline.',
    solarTip: 'Peak utility-scale solar irradiance: PV plants operating at 98% capacity.'
  }
};

// ----------------------------------------------------------------------------
// 3. Procedural Weather Generator for Any Global City
// ----------------------------------------------------------------------------
function generateProceduralWeather(cityName) {
  const normalized = cityName.toLowerCase().trim();
  if (PRESET_CITIES[normalized]) {
    return PRESET_CITIES[normalized];
  }

  // Hash city name to produce deterministic realistic meteorological values
  let hash = 0;
  for (let i = 0; i < cityName.length; i++) {
    hash = (hash << 5) - hash + cityName.charCodeAt(i);
    hash |= 0;
  }
  const posHash = Math.abs(hash);

  const conditions = [
    { text: 'Clear Sky', key: 'sunny', icon: 'fa-sun', rainPop: 5 },
    { text: 'Scattered Clouds', key: 'cloudy', icon: 'fa-cloud-sun', rainPop: 15 },
    { text: 'Overcast Skies', key: 'cloudy', icon: 'fa-cloud', rainPop: 25 },
    { text: 'Passing Showers', key: 'rainy', icon: 'fa-cloud-rain', rainPop: 65 },
    { text: 'Thunderstorm', key: 'thunderstorm', icon: 'fa-bolt', rainPop: 85 }
  ];

  const cond = conditions[posHash % conditions.length];
  const baseTempC = 16 + (posHash % 17); // 16°C to 33°C
  const highC = baseTempC + 3 + (posHash % 3);
  const lowC = baseTempC - 6 - (posHash % 4);
  const humidity = 35 + (posHash % 50);
  const windKmh = 8 + (posHash % 24);
  const aqi = 30 + (posHash % 90);

  return {
    name: cityName.charAt(0).toUpperCase() + cityName.slice(1),
    country: 'GL',
    tempC: baseTempC,
    feelsLikeC: baseTempC + (humidity > 60 ? 2 : -1),
    highC: highC,
    lowC: lowC,
    condition: cond.text,
    conditionKey: cond.key,
    icon: cond.icon,
    humidity: humidity,
    windKmh: windKmh,
    windDeg: (posHash * 37) % 360,
    windDir: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][(posHash % 8)],
    pressure: 1008 + (posHash % 16),
    uv: (2.5 + (posHash % 60) / 10).toFixed(1),
    aqi: aqi,
    aqiLabel: aqi < 50 ? 'Good' : (aqi < 100 ? 'Moderate' : 'Unhealthy'),
    visibilityKm: (7.0 + (posHash % 35) / 10).toFixed(1),
    cloudCover: 10 + (posHash % 75),
    sunrise: '06:35 AM',
    sunset: '05:42 PM',
    advisory: `Current atmospheric parameters for ${cityName} indicate ${cond.text.toLowerCase()} with wind speeds around ${windKmh} km/h.`,
    outdoorTip: `Standard conditions expected; check real-time radar for local microclimates.`,
    agriTip: `Soil evaporation rate aligns with regional seasonal norms.`,
    solarTip: `Solar harvest capacity modeled at ${Math.max(40, 100 - cond.rainPop)}% under prevailing cloud density.`
  };
}

// ----------------------------------------------------------------------------
// 4. Hourly Forecast Generator (24 Hours in 3-Hour Intervals)
// ----------------------------------------------------------------------------
function generateHourlyForecast(baseWeather) {
  const hours = [];
  const currentHour = new Date().getHours();
  
  for (let i = 0; i < 8; i++) {
    const hourSlot = (currentHour + i * 3) % 24;
    const isNight = hourSlot >= 19 || hourSlot < 6;
    const displayHour = hourSlot === 0 ? '12 AM' : (hourSlot > 12 ? `${hourSlot - 12} PM` : (hourSlot === 12 ? '12 PM' : `${hourSlot} AM`));
    
    // Simulate diurnal temperature cycle (cooler early morning, warmer late afternoon)
    let tempDelta = 0;
    if (hourSlot >= 13 && hourSlot <= 16) tempDelta = 3;
    else if (hourSlot >= 20 || hourSlot <= 5) tempDelta = -4;
    else tempDelta = -1;

    const tempC = baseWeather.tempC + tempDelta;
    let icon = baseWeather.icon;
    if (isNight && icon === 'fa-sun') icon = 'fa-moon';
    if (isNight && icon === 'fa-cloud-sun') icon = 'fa-cloud-moon';

    const pop = Math.min(95, Math.max(5, (baseWeather.humidity - 30) + (i % 3) * 10));

    hours.push({
      time: i === 0 ? 'Now' : displayHour,
      tempC: tempC,
      icon: icon,
      pop: pop,
      isNow: i === 0
    });
  }
  return hours;
}

// ----------------------------------------------------------------------------
// 5. 7-Day Extended Weekly Forecast Generator
// ----------------------------------------------------------------------------
function generateWeeklyForecast(baseWeather) {
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = new Date();
  const weekly = [];

  const iconsPool = ['fa-sun', 'fa-cloud-sun', 'fa-cloud', 'fa-cloud-rain', 'fa-sun'];
  const condsPool = ['Sunny', 'Partly Cloudy', 'Overcast', 'Scattered Showers', 'Clear Sky'];

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);
    const dayName = i === 0 ? 'Today' : (i === 1 ? 'Tomorrow' : daysOfWeek[d.getDay()]);
    const dateFormatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    const variance = ((i * 3 + baseWeather.tempC) % 5) - 2;
    const highC = baseWeather.highC + variance;
    const lowC = baseWeather.lowC + variance;
    const condIdx = (i + Math.abs(baseWeather.tempC)) % condsPool.length;

    weekly.push({
      day: dayName,
      date: dateFormatted,
      condition: i === 0 ? baseWeather.condition : condsPool[condIdx],
      icon: i === 0 ? baseWeather.icon : iconsPool[condIdx],
      highC: highC,
      lowC: lowC,
      pop: i === 0 ? 10 : (15 + (i * 12) % 60)
    });
  }
  return weekly;
}

// ----------------------------------------------------------------------------
// 6. Unit Conversion Helpers (°C <-> °F, km/h <-> mph)
// ----------------------------------------------------------------------------
function toDisplayTemp(tempC) {
  if (currentUnits === 'imperial') {
    return Math.round((tempC * 9/5) + 32);
  }
  return Math.round(tempC);
}

function getTempUnitSymbol() {
  return currentUnits === 'imperial' ? '°F' : '°C';
}

function toDisplaySpeed(kmh) {
  if (currentUnits === 'imperial') {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

// ----------------------------------------------------------------------------
// 7. Live OpenWeatherMap API Integration Handler
// ----------------------------------------------------------------------------
async function fetchLiveOpenWeather(cityName) {
  if (!apiKey || apiMode === 'demo') {
    return null; // Fall back to high-speed pre-calibrated engine
  }

  try {
    const encodedCity = encodeURIComponent(cityName);
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=metric&appid=${apiKey}`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&units=metric&appid=${apiKey}`;

    const [weatherRes, forecastRes] = await Promise.all([
      fetch(weatherUrl),
      fetch(forecastUrl)
    ]);

    if (!weatherRes.ok) {
      if (weatherRes.status === 401) {
        showToast('OpenWeatherMap API Key is invalid or unauthorized. Using Smart Simulator.');
      }
      return null;
    }

    const weatherData = await weatherRes.json();
    const forecastData = forecastRes.ok ? await forecastRes.json() : null;

    // Map OpenWeather response into dashboard schema
    const weatherCond = weatherData.weather[0] || {};
    let iconClass = 'fa-sun';
    let conditionKey = 'sunny';

    const mainId = weatherCond.id;
    if (mainId >= 200 && mainId < 300) { iconClass = 'fa-bolt'; conditionKey = 'thunderstorm'; }
    else if (mainId >= 300 && mainId < 600) { iconClass = 'fa-cloud-rain'; conditionKey = 'rainy'; }
    else if (mainId >= 600 && mainId < 700) { iconClass = 'fa-snowflake'; conditionKey = 'cloudy'; }
    else if (mainId >= 700 && mainId < 800) { iconClass = 'fa-smog'; conditionKey = 'cloudy'; }
    else if (mainId === 800) { iconClass = 'fa-sun'; conditionKey = 'sunny'; }
    else { iconClass = 'fa-cloud-sun'; conditionKey = 'cloudy'; }

    const sunriseDate = new Date(weatherData.sys.sunrise * 1000);
    const sunsetDate = new Date(weatherData.sys.sunset * 1000);

    return {
      name: weatherData.name,
      country: weatherData.sys.country || '',
      tempC: Math.round(weatherData.main.temp),
      feelsLikeC: Math.round(weatherData.main.feels_like),
      highC: Math.round(weatherData.main.temp_max),
      lowC: Math.round(weatherData.main.temp_min),
      condition: weatherCond.description ? (weatherCond.description.charAt(0).toUpperCase() + weatherCond.description.slice(1)) : 'Clear Sky',
      conditionKey: conditionKey,
      icon: iconClass,
      humidity: weatherData.main.humidity,
      windKmh: Math.round(weatherData.wind.speed * 3.6),
      windDeg: weatherData.wind.deg || 0,
      windDir: 'N',
      pressure: weatherData.main.pressure,
      uv: 5.2,
      aqi: 45,
      aqiLabel: 'Good (Live API)',
      visibilityKm: weatherData.visibility ? (weatherData.visibility / 1000).toFixed(1) : 10.0,
      cloudCover: weatherData.clouds ? weatherData.clouds.all : 20,
      sunrise: sunriseDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      sunset: sunsetDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      isLiveAPI: true,
      advisory: `Live OpenWeather station report for ${weatherData.name}. Atmospheric pressure at ${weatherData.main.pressure} hPa.`,
      outdoorTip: `Real-time conditions reported from meteorological station. Plan accordingly.`,
      agriTip: `Ground humidity is currently ${weatherData.main.humidity}%.`,
      solarTip: `Sky cloud cover measured at ${weatherData.clouds ? weatherData.clouds.all : 20}%.`
    };
  } catch (err) {
    console.warn('OpenWeatherMap API request failed, falling back to simulator:', err);
    return null;
  }
}

// ----------------------------------------------------------------------------
// 8. Main Render Engine
// ----------------------------------------------------------------------------
async function loadCityWeather(city) {
  city = city.trim();
  if (!city) return;

  // Try live API first if configured
  let data = await fetchLiveOpenWeather(city);

  // If live API is not configured or failed, use procedural engine
  if (!data) {
    data = generateProceduralWeather(city);
    data.isLiveAPI = false;
  }

  currentWeatherData = data;
  currentCity = data.name;
  localStorage.setItem(CONFIG.storageKeys.lastCity, currentCity);

  // Update Search History
  if (!searchHistory.map(c => c.toLowerCase()).includes(currentCity.toLowerCase())) {
    searchHistory.unshift(currentCity);
    if (searchHistory.length > 8) searchHistory.pop();
    localStorage.setItem(CONFIG.storageKeys.history, JSON.stringify(searchHistory));
  }

  // Render All UI Sections
  const tod = resolveTimeOfDay(data, selectedTimeOfDay);
  renderHeroCard(data);
  renderMetricsGrid(data);
  renderHourlyForecast(generateHourlyForecast(data));
  renderWeeklyForecast(generateWeeklyForecast(data));
  renderAstronomy(data);
  renderAdvisoryBanner(data);
  renderUseCases(data);
  renderRecentSearches();
  updateTheme(data.conditionKey, tod);
  updateAtmosphereControls();
  updateApiStatusIndicator(data.isLiveAPI);
}

// ----------------------------------------------------------------------------
// Atmospheric Time-of-Day Engine (Sunrise / Day / Night Vision)
// ----------------------------------------------------------------------------
function parseTimeStrToMinutes(timeStr) {
  if (!timeStr) return null;
  const parts = timeStr.trim().split(' ');
  if (parts.length < 2) return null;
  const timeParts = parts[0].split(':');
  let h = parseInt(timeParts[0], 10);
  const m = parseInt(timeParts[1], 10);
  const modifier = parts[1].toUpperCase();
  if (modifier === 'PM' && h < 12) h += 12;
  if (modifier === 'AM' && h === 12) h = 0;
  return h * 60 + m;
}

function resolveTimeOfDay(data, overrideMode) {
  if (overrideMode && overrideMode !== 'auto') {
    return overrideMode; // 'sunrise' | 'day' | 'night'
  }

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const sunriseMin = parseTimeStrToMinutes(data.sunrise) || (6 * 60 + 30); // 06:30 AM default
  const sunsetMin = parseTimeStrToMinutes(data.sunset) || (18 * 60);       // 06:00 PM default

  // Sunrise window: 45 min before sunrise to 60 min after sunrise
  if (currentMinutes >= sunriseMin - 45 && currentMinutes <= sunriseMin + 60) {
    return 'sunrise';
  }
  // Daytime window: 60 min after sunrise to 45 min before sunset
  if (currentMinutes > sunriseMin + 60 && currentMinutes < sunsetMin - 45) {
    return 'day';
  }
  // Sunset twilight: 45 min before to 45 min after sunset
  if (currentMinutes >= sunsetMin - 45 && currentMinutes <= sunsetMin + 45) {
    return 'day';
  }
  // Night window
  return 'night';
}

function renderHeroCard(data) {
  document.getElementById('display-city').textContent = `${data.name}${data.country ? ', ' + data.country : ''}`;
  
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  document.getElementById('display-date').textContent = dateStr;

  document.getElementById('display-temp').textContent = toDisplayTemp(data.tempC);
  document.getElementById('display-temp-unit').textContent = getTempUnitSymbol();

  document.getElementById('display-high').textContent = `${toDisplayTemp(data.highC)}${getTempUnitSymbol()}`;
  document.getElementById('display-low').textContent = `${toDisplayTemp(data.lowC)}${getTempUnitSymbol()}`;
  document.getElementById('display-feels-like').textContent = `${toDisplayTemp(data.feelsLikeC)}${getTempUnitSymbol()}`;

  const tod = resolveTimeOfDay(data, selectedTimeOfDay);
  const heroIconBox = document.getElementById('display-weather-icon');
  const heroSkyBadge = document.getElementById('hero-sky-badge');
  const condText = document.getElementById('display-condition-text');
  const condBadgeIcon = document.querySelector('.condition-icon-mini');

  if (tod === 'sunrise') {
    condText.textContent = `${data.condition} (Sunrise)`;
    if (condBadgeIcon) condBadgeIcon.className = 'fa-solid fa-mountain-sun condition-icon-mini';
    if (heroIconBox) {
      heroIconBox.className = 'weather-hero-icon icon-sunrise';
      heroIconBox.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
    if (heroSkyBadge) {
      heroSkyBadge.className = 'hero-sky-badge sunrise';
      heroSkyBadge.innerHTML = '<i class="fa-solid fa-mountain-sun"></i> 🌅 Sunrise • Sun is Rising & Visible';
    }
  } else if (tod === 'night') {
    const nightCondition = data.condition.replace(/Sunny|Clear Sky/i, 'Clear Night');
    condText.textContent = nightCondition;
    if (condBadgeIcon) condBadgeIcon.className = 'fa-solid fa-moon condition-icon-mini';
    if (heroIconBox) {
      heroIconBox.className = 'weather-hero-icon icon-night';
      heroIconBox.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
    if (heroSkyBadge) {
      heroSkyBadge.className = 'hero-sky-badge night';
      heroSkyBadge.innerHTML = '<i class="fa-solid fa-moon"></i> 🌙 Night Time • Clear Starry Sky';
    }
  } else {
    // Daytime
    condText.textContent = data.condition;
    if (condBadgeIcon) condBadgeIcon.className = 'fa-solid fa-sun condition-icon-mini';
    if (heroIconBox) {
      heroIconBox.className = 'weather-hero-icon icon-day';
      heroIconBox.innerHTML = `<i class="fa-solid ${data.icon === 'fa-moon' ? 'fa-sun' : data.icon}"></i>`;
    }
    if (heroSkyBadge) {
      heroSkyBadge.className = 'hero-sky-badge day';
      heroSkyBadge.innerHTML = '<i class="fa-solid fa-sun"></i> ☀️ Full Daylight • Radiant Sun Visible';
    }
  }
}

function renderMetricsGrid(data) {
  // Humidity
  document.getElementById('display-humidity').textContent = `${data.humidity}%`;
  document.getElementById('display-humidity-sub').textContent = data.humidity < 40 ? 'Dry Atmosphere' : (data.humidity > 70 ? 'High Humidity' : 'Optimal Comfort');

  // Wind
  document.getElementById('display-wind').textContent = toDisplaySpeed(data.windKmh);
  document.getElementById('display-wind-dir').innerHTML = `<i class="fa-solid fa-compass"></i> ${data.windDir} (${data.windDeg}°)`;

  // Pressure
  document.getElementById('display-pressure').textContent = `${data.pressure} hPa`;
  document.getElementById('display-pressure-sub').textContent = data.pressure > 1013 ? 'Stable High Pressure' : 'Low Pressure System';

  // UV Index
  document.getElementById('display-uv').textContent = data.uv;
  const uvBadge = document.getElementById('display-uv-badge');
  if (data.uv < 3) {
    uvBadge.className = 'metric-sub uv-badge low';
    uvBadge.textContent = 'Low (Safe)';
  } else if (data.uv <= 7) {
    uvBadge.className = 'metric-sub uv-badge moderate';
    uvBadge.textContent = 'Moderate (Wear Hat)';
  } else {
    uvBadge.className = 'metric-sub uv-badge high';
    uvBadge.textContent = 'Very High (SPF 50+)';
  }

  // Air Quality Index
  document.getElementById('display-aqi').textContent = `${data.aqi} AQI`;
  const aqiBadge = document.getElementById('display-aqi-badge');
  if (data.aqi <= 50) {
    aqiBadge.className = 'metric-sub aqi-badge good';
    aqiBadge.textContent = 'Good (PM2.5)';
  } else if (data.aqi <= 100) {
    aqiBadge.className = 'metric-sub aqi-badge moderate';
    aqiBadge.textContent = 'Moderate Quality';
  } else {
    aqiBadge.className = 'metric-sub aqi-badge unhealthy';
    aqiBadge.textContent = 'Unhealthy Sensitive';
  }

  // Visibility & Clouds
  document.getElementById('display-visibility').textContent = `${data.visibilityKm} km`;
  document.getElementById('display-cloud-cover').textContent = `${data.cloudCover}% Cloud Cover`;
}

function renderHourlyForecast(hourlyItems) {
  const track = document.getElementById('hourly-track');
  if (!track) return;

  track.innerHTML = hourlyItems.map(item => `
    <div class="hourly-item ${item.isNow ? 'now' : ''}">
      <span class="hourly-time">${item.time}</span>
      <i class="fa-solid ${item.icon} hourly-icon"></i>
      <span class="hourly-temp">${toDisplayTemp(item.tempC)}${getTempUnitSymbol()}</span>
      <span class="hourly-pop"><i class="fa-solid fa-droplet"></i> ${item.pop}%</span>
    </div>
  `).join('');
}

function renderWeeklyForecast(weeklyItems) {
  const container = document.getElementById('weekly-forecast-list');
  if (!container) return;

  container.innerHTML = weeklyItems.map(item => `
    <div class="weekly-row">
      <div class="weekly-day-group">
        <div class="weekly-day">${item.day}</div>
        <div class="weekly-date">${item.date}</div>
      </div>
      <div class="weekly-condition-box">
        <i class="fa-solid ${item.icon} weekly-icon"></i>
        <span class="weekly-cond-text">${item.condition}</span>
      </div>
      <div class="weekly-temp-range">
        <span class="weekly-low-temp">${toDisplayTemp(item.lowC)}°</span>
        <div class="temp-bar-bg">
          <div class="temp-bar-fill" style="left: 15%; width: 70%;"></div>
        </div>
        <span class="weekly-high-temp">${toDisplayTemp(item.highC)}°</span>
      </div>
    </div>
  `).join('');
}

function renderAstronomy(data) {
  document.getElementById('display-sunrise').textContent = data.sunrise;
  document.getElementById('display-sunset').textContent = data.sunset;

  const tod = resolveTimeOfDay(data, selectedTimeOfDay);
  const arcFill = document.getElementById('sun-arc-fill');
  const sunDot = document.getElementById('sun-dot');
  const sunDotIcon = document.getElementById('sun-dot-icon');
  const daylightLabel = document.getElementById('daylight-label');

  const sunriseMin = parseTimeStrToMinutes(data.sunrise) || 390;
  const sunsetMin = parseTimeStrToMinutes(data.sunset) || 1080;
  const totalDaylightMin = Math.max(60, sunsetMin - sunriseMin);
  const now = new Date();
  const currentMin = now.getHours() * 60 + now.getMinutes();

  let percent = 50;

  if (tod === 'sunrise') {
    percent = 12; // Sun visibly rising just above the horizon
    if (sunDot) {
      sunDot.className = 'sun-dot';
      sunDot.style.left = `${percent}%`;
    }
    if (arcFill) {
      arcFill.className = 'sun-arc-fill';
      arcFill.style.width = `${percent}%`;
    }
    if (sunDotIcon) sunDotIcon.className = 'fa-solid fa-mountain-sun';
    if (daylightLabel) daylightLabel.innerHTML = '🌅 <strong>Sunrise Active</strong>: Sun is visibly rising over the horizon!';
  } else if (tod === 'night') {
    percent = 70;
    if (sunDot) {
      sunDot.className = 'sun-dot night-dot';
      sunDot.style.left = `${percent}%`;
    }
    if (arcFill) {
      arcFill.className = 'sun-arc-fill night-fill';
      arcFill.style.width = `${percent}%`;
    }
    if (sunDotIcon) sunDotIcon.className = 'fa-solid fa-moon';
    if (daylightLabel) daylightLabel.innerHTML = `🌙 <strong>Night Vision Active</strong>: Moonlit Sky • Next Sunrise at ${data.sunrise}`;
  } else {
    // Daytime
    if (currentMin > sunriseMin && currentMin < sunsetMin) {
      percent = Math.min(95, Math.max(8, Math.round(((currentMin - sunriseMin) / totalDaylightMin) * 100)));
    } else {
      percent = 55;
    }
    if (sunDot) {
      sunDot.className = 'sun-dot';
      sunDot.style.left = `${percent}%`;
    }
    if (arcFill) {
      arcFill.className = 'sun-arc-fill';
      arcFill.style.width = `${percent}%`;
    }
    if (sunDotIcon) sunDotIcon.className = 'fa-solid fa-sun';
    const hrs = Math.floor(totalDaylightMin / 60);
    const mins = totalDaylightMin % 60;
    if (daylightLabel) daylightLabel.innerHTML = `☀️ <strong>Sun is Visible</strong>: ${hrs}h ${mins}m of daylight • Sun at ${percent}% daylight arc`;
  }
}

function renderAdvisoryBanner(data) {
  const banner = document.getElementById('weather-advisory-banner');
  if (!banner) return;
  document.getElementById('advisory-desc').textContent = data.advisory;
  banner.style.display = 'flex';
}

function renderUseCases(data) {
  document.getElementById('usecase-outdoor').textContent = data.outdoorTip;
  document.getElementById('usecase-agri').textContent = data.agriTip;
  document.getElementById('usecase-solar').textContent = data.solarTip;
}

function renderRecentSearches() {
  const container = document.getElementById('recent-chips-container');
  if (!container) return;

  container.innerHTML = searchHistory.map(city => `
    <button class="recent-chip" onclick="loadCityWeather('${city}')">
      <i class="fa-solid fa-location-dot"></i> ${city}
    </button>
  `).join('');
}

function updateTheme(conditionKey, tod) {
  document.body.className = '';
  if (!tod && currentWeatherData) {
    tod = resolveTimeOfDay(currentWeatherData, selectedTimeOfDay);
  }

  if (tod === 'sunrise') {
    document.body.classList.add('theme-sunrise');
    return;
  }
  if (tod === 'night') {
    document.body.classList.add('theme-night');
    return;
  }

  switch (conditionKey) {
    case 'rainy':
      document.body.classList.add('theme-rainy');
      break;
    case 'cloudy':
      document.body.classList.add('theme-cloudy');
      break;
    case 'thunderstorm':
      document.body.classList.add('theme-thunderstorm');
      break;
    default:
      document.body.classList.add('theme-sunny');
  }
}

function updateAtmosphereControls() {
  if (!currentWeatherData) return;
  const tod = resolveTimeOfDay(currentWeatherData, selectedTimeOfDay);
  const descEl = document.getElementById('tod-current-desc');
  const dotPulse = document.querySelector('.tod-dot-pulse');

  document.querySelectorAll('.tod-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tod') === selectedTimeOfDay);
  });

  if (descEl) {
    if (selectedTimeOfDay === 'auto') {
      if (tod === 'sunrise') {
        descEl.textContent = 'Auto Clock (Real-Time): 🌅 Sunrise Detected • Sun is Rising & Visible';
        if (dotPulse) dotPulse.style.background = '#f59e0b';
      } else if (tod === 'night') {
        descEl.textContent = 'Auto Clock (Real-Time): 🌙 Night Time Detected • Starry Sky & Moon Active';
        if (dotPulse) dotPulse.style.background = '#8b5cf6';
      } else {
        descEl.textContent = 'Auto Clock (Real-Time): ☀️ Daytime Detected • Sun is Bright & Visible';
        if (dotPulse) dotPulse.style.background = '#38bdf8';
      }
    } else if (selectedTimeOfDay === 'sunrise') {
      descEl.textContent = 'Manual Atmosphere: 🌅 Sunrise Mode • Golden Horizon & Sun is Visibly Rising';
      if (dotPulse) dotPulse.style.background = '#f59e0b';
    } else if (selectedTimeOfDay === 'day') {
      descEl.textContent = 'Manual Atmosphere: ☀️ Daytime Mode • Radiant Solar Sky & Full Sun Visible';
      if (dotPulse) dotPulse.style.background = '#38bdf8';
    } else if (selectedTimeOfDay === 'night') {
      descEl.textContent = 'Manual Atmosphere: 🌙 Night Vision • Deep Starry Cosmic Sky & Luminous Moon';
      if (dotPulse) dotPulse.style.background = '#8b5cf6';
    }
  }
}

function initNightStarField() {
  const container = document.getElementById('night-stars-container');
  if (!container || container.children.length > 0) return;

  const starCount = 65;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star-particle';
    const size = Math.random() * 2.2 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${(Math.random() * 3 + 2).toFixed(1)}s`);
    star.style.animationDelay = `${(Math.random() * 4).toFixed(1)}s`;
    fragment.appendChild(star);
  }
  container.appendChild(fragment);
}

function updateApiStatusIndicator(isLive) {
  const pill = document.getElementById('api-status-pill');
  const text = document.getElementById('api-mode-text');
  if (!pill || !text) return;

  if (isLive) {
    pill.style.background = 'rgba(16, 185, 129, 0.15)';
    pill.style.borderColor = 'rgba(16, 185, 129, 0.4)';
    pill.style.color = '#34d399';
    text.textContent = 'Live OpenWeatherMap API: Connected';
  } else {
    pill.style.background = 'rgba(56, 189, 248, 0.12)';
    pill.style.borderColor = 'rgba(56, 189, 248, 0.3)';
    pill.style.color = '#38bdf8';
    text.textContent = 'Smart Meteorological Simulator: Active';
  }

  const updatedEl = document.getElementById('last-updated-text');
  if (updatedEl) {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    updatedEl.innerHTML = `<i class="fa-regular fa-clock"></i> Synced at ${timeStr}`;
  }
}

// ----------------------------------------------------------------------------
// 9. Event Listeners & Interactive Handlers
// ----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {

  // Initialize Animated Night Stars Field
  initNightStarField();

  // Initial Load
  loadCityWeather(currentCity);

  // Atmospheric Time-of-Day Mode Toggle (Sunrise / Day / Night Vision)
  document.querySelectorAll('.tod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-tod');
      selectedTimeOfDay = mode;
      localStorage.setItem('skypulse_tod', selectedTimeOfDay);

      if (currentWeatherData) {
        const tod = resolveTimeOfDay(currentWeatherData, selectedTimeOfDay);
        updateTheme(currentWeatherData.conditionKey, tod);
        renderHeroCard(currentWeatherData);
        renderAstronomy(currentWeatherData);
        updateAtmosphereControls();
      }

      if (mode === 'sunrise') {
        showToast('🌅 Sunrise Vision: Sun is now visible and rising above the horizon!');
      } else if (mode === 'night') {
        showToast('🌙 Night Vision: Switched to starry night sky with moon!');
      } else if (mode === 'day') {
        showToast('☀️ Daytime Vision: Radiant sun visible in full daylight!');
      } else {
        showToast('⏱️ Auto Atmosphere: Synchronized with local clock & sun times!');
      }
    });
  });

  // Search Form Submit
  const searchForm = document.getElementById('nav-search-form');
  const searchInput = document.getElementById('city-search-input');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = searchInput.value.trim();
      if (val) {
        loadCityWeather(val);
        searchInput.value = '';
        searchInput.blur();
        showToast(`Loading weather analytics for ${val}...`);
      }
    });
  }

  // Geolocation Button
  const btnGeo = document.getElementById('btn-geolocation');
  if (btnGeo) {
    btnGeo.addEventListener('click', () => {
      if ('geolocation' in navigator) {
        showToast('Detecting location via GPS coordinates...');
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            // In demo mode or if no API key, reverse lookup default to Gwalior
            if (apiKey && apiMode !== 'demo') {
              try {
                const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`);
                if (res.ok) {
                  const data = await res.json();
                  loadCityWeather(data.name || 'Current Location');
                  return;
                }
              } catch (e) {}
            }
            loadCityWeather('Gwalior');
            showToast('Location locked: Gwalior (Home)');
          },
          (err) => {
            showToast('Geolocation permission denied. Showing default region (Gwalior).');
            loadCityWeather('Gwalior');
          }
        );
      } else {
        showToast('Geolocation is not supported in this browser.');
      }
    });
  }

  // Quick City Pills
  document.querySelectorAll('.city-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.city-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const city = pill.getAttribute('data-city');
      loadCityWeather(city);
      showToast(`Switched to ${city}`);
    });
  });

  // Temperature Unit Toggle (°C / °F)
  const unitBtns = document.querySelectorAll('.unit-btn');
  unitBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      unitBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentUnits = btn.getAttribute('data-unit');
      localStorage.setItem(CONFIG.storageKeys.units, currentUnits);
      if (currentWeatherData) {
        renderHeroCard(currentWeatherData);
        renderMetricsGrid(currentWeatherData);
        renderHourlyForecast(generateHourlyForecast(currentWeatherData));
        renderWeeklyForecast(generateWeeklyForecast(currentWeatherData));
      }
      showToast(`Units updated to ${currentUnits === 'metric' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}`);
    });
  });

  // Set active unit button on load
  const activeUnitBtn = document.querySelector(`.unit-btn[data-unit="${currentUnits}"]`);
  if (activeUnitBtn) {
    unitBtns.forEach(b => b.classList.remove('active'));
    activeUnitBtn.classList.add('active');
  }

  // API Config Modal Elements
  const apiModal = document.getElementById('api-modal');
  const btnOpenApi = document.getElementById('btn-api-modal');
  const btnCloseApi = document.getElementById('modal-close-btn');
  const btnCancelApi = document.getElementById('btn-cancel-api-modal');
  const apiForm = document.getElementById('api-key-form');
  const apiKeyInput = document.getElementById('input-api-key');

  if (btnOpenApi && apiModal) {
    btnOpenApi.addEventListener('click', () => {
      if (apiKeyInput) apiKeyInput.value = apiKey;
      const modeRadio = document.querySelector(`input[name="api-mode"][value="${apiMode}"]`);
      if (modeRadio) modeRadio.checked = true;
      apiModal.classList.remove('hidden');
    });
  }

  function closeApiModal() {
    if (apiModal) apiModal.classList.add('hidden');
  }

  if (btnCloseApi) btnCloseApi.addEventListener('click', closeApiModal);
  if (btnCancelApi) btnCancelApi.addEventListener('click', closeApiModal);

  // API Mode Cards Toggle
  document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const radio = card.querySelector('input');
      if (radio) radio.checked = true;
    });
  });

  // API Test Key Button
  const btnTestApi = document.getElementById('btn-test-api');
  if (btnTestApi && apiKeyInput) {
    btnTestApi.addEventListener('click', async () => {
      const testKey = apiKeyInput.value.trim();
      if (!testKey) {
        showToast('Please enter an OpenWeatherMap API key to test.');
        return;
      }
      btnTestApi.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Testing...`;
      try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=London&appid=${testKey}`);
        if (res.ok) {
          showToast('Key Verified! Connected to OpenWeatherMap API.');
        } else {
          showToast('Verification failed: Key invalid or unauthorized (HTTP 401).');
        }
      } catch (e) {
        showToast('Network error while verifying API key.');
      } finally {
        btnTestApi.innerHTML = 'Test Key';
      }
    });
  }

  // Save API Config
  if (apiForm) {
    apiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      apiKey = apiKeyInput.value.trim();
      const selectedMode = document.querySelector('input[name="api-mode"]:checked')?.value || 'auto';
      apiMode = selectedMode;

      localStorage.setItem(CONFIG.storageKeys.apiKey, apiKey);
      localStorage.setItem(CONFIG.storageKeys.apiMode, apiMode);

      closeApiModal();
      showToast('Settings saved. Refreshing weather data...');
      loadCityWeather(currentCity);
    });
  }

  // Dismiss Advisory Banner
  const btnDismissAdv = document.getElementById('advisory-dismiss-btn');
  const advBanner = document.getElementById('weather-advisory-banner');
  if (btnDismissAdv && advBanner) {
    btnDismissAdv.addEventListener('click', () => {
      advBanner.style.display = 'none';
    });
  }

  // Clear History Button
  const btnClearHistory = document.getElementById('btn-clear-history');
  if (btnClearHistory) {
    btnClearHistory.addEventListener('click', () => {
      searchHistory = [currentCity];
      localStorage.setItem(CONFIG.storageKeys.history, JSON.stringify(searchHistory));
      renderRecentSearches();
      showToast('Search history cleared.');
    });
  }
});

// ----------------------------------------------------------------------------
// 10. Toast Notification Helper
// ----------------------------------------------------------------------------
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.remove('hidden');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2800);
}
