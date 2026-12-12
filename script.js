/* =========================================================
   Weather Information Website - script.js
   Plain JavaScript (no frameworks)
   ========================================================= */

// ---------- 1. Settings ----------

// STEP 1: Paste your free OpenWeatherMap API key between the quotes.
// NOTE: Anything in frontend JavaScript is visible to anyone who opens
// the browser's DevTools, so this key is NOT truly secret.
const API_KEY = "92ea87e9b5c48450aeddde765bdd5ccd";

// OpenWeatherMap "Current Weather" endpoint
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// ---------- 2. Get the HTML elements we need ----------
const searchForm  = document.getElementById("search-form");
const cityInput   = document.getElementById("city-input");
const searchBtn   = document.getElementById("search-btn");

const loader      = document.getElementById("loader");
const errorBox    = document.getElementById("error-box");
const errorText   = document.getElementById("error-text");
const weatherCard = document.getElementById("weather-card");

const cityName    = document.getElementById("city-name");
const countryName = document.getElementById("country-name");
const weatherIcon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const condition   = document.getElementById("condition");
const feelsLike   = document.getElementById("feels-like");
const humidity    = document.getElementById("humidity");
const windSpeed   = document.getElementById("wind-speed");

// ---------- 3. Small helper functions to show/hide parts of the page ----------

// Hide loader, error and weather card (a clean slate)
function resetView() {
  loader.classList.add("hidden");
  errorBox.classList.add("hidden");
  weatherCard.classList.add("hidden");
}

function showLoading() {
  resetView();
  loader.classList.remove("hidden");
  searchBtn.disabled = true;          // stop double-clicking while loading
}

function showError(message) {
  resetView();
  errorText.textContent = message;    // textContent is safe (no HTML injection)
  errorBox.classList.remove("hidden");
}

// ---------- 4. Fetch weather data from the API ----------
async function getWeather(city) {
  // Check that the student has replaced the placeholder key
  if (API_KEY === "YOUR_API_KEY_HERE" || API_KEY.trim() === "") {
    throw new Error("API key is missing. Open script.js and paste your OpenWeatherMap API key.");
  }

  // Build the request URL.
  // encodeURIComponent makes special characters safe (e.g. "New York" -> "New%20York")
  // units=metric gives temperature in Celsius and wind speed in m/s
  const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  let response;

  // 4a. Send the request. If the internet is down, fetch() itself fails.
  try {
    response = await fetch(url);
  } catch (networkError) {
    throw new Error("Network problem. Please check your internet connection and try again.");
  }

  // 4b. The server replied, but the reply might be an error (check the status code)
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`City "${city}" was not found. Please check the spelling.`);
    }
    if (response.status === 401) {
      throw new Error("Invalid API key. Check your key in script.js (new keys can take up to 2 hours to activate).");
    }
    if (response.status === 429) {
      throw new Error("Too many requests. Please wait a minute and try again.");
    }
    if (response.status >= 500) {
      throw new Error("The weather server has a problem right now. Please try again later.");
    }
    throw new Error("Something went wrong while getting the weather. Please try again.");
  }

  // 4c. Convert the reply (JSON text) into a JavaScript object
  let data;
  try {
    data = await response.json();
  } catch (jsonError) {
    throw new Error("Received unreadable data from the weather server.");
  }

  // 4d. Make sure the important parts really exist
  const hasMain    = data && data.main && typeof data.main.temp === "number";
  const hasWeather = data && Array.isArray(data.weather) && data.weather.length > 0;

  if (!hasMain || !hasWeather) {
    throw new Error("Weather information is not available for this city right now.");
  }

  return data;
}

// ---------- 5. Show the weather data on the page ----------
function showWeather(data) {
  const info = data.weather[0];   // first item has condition + icon

  // City and country (use fallbacks if something is missing)
  cityName.textContent    = data.name || "Unknown city";
  countryName.textContent = (data.sys && data.sys.country) ? data.sys.country : "N/A";

  // Temperature and condition
  temperature.textContent = Math.round(data.main.temp);
  condition.textContent   = info.description || info.main || "N/A";

  // Weather icon from OpenWeatherMap
  if (info.icon) {
    weatherIcon.src = `https://openweathermap.org/img/wn/${info.icon}@4x.png`;
    weatherIcon.alt = info.description || "Weather icon";
    weatherIcon.classList.remove("hidden");
  } else {
    weatherIcon.classList.add("hidden");
  }

  // Feels-like temperature (may be missing, so check first)
  feelsLike.textContent = typeof data.main.feels_like === "number"
    ? `${Math.round(data.main.feels_like)}°C`
    : "N/A";

  // Humidity
  humidity.textContent = typeof data.main.humidity === "number"
    ? `${data.main.humidity}%`
    : "N/A";

  // Wind speed: API gives metres/second. Multiply by 3.6 to get km/h.
  windSpeed.textContent = (data.wind && typeof data.wind.speed === "number")
    ? `${(data.wind.speed * 3.6).toFixed(1)} km/h`
    : "N/A";

  // Finally, reveal the weather card
  resetView();
  weatherCard.classList.remove("hidden");
}

// ---------- 6. Handle the search ----------
async function handleSearch(event) {
  event.preventDefault();               // stop the form from reloading the page

  const city = cityInput.value.trim();  // trim() removes extra spaces

  // Empty input check
  if (city === "") {
    showError("Please enter a city name.");
    return;
  }

  showLoading();

  try {
    const data = await getWeather(city);
    showWeather(data);
  } catch (error) {
    showError(error.message);           // show the friendly message we wrote above
  } finally {
    searchBtn.disabled = false;         // always re-enable the button
  }
}

// ---------- 7. Connect the form to our function ----------
// Works for both the Search button click and pressing Enter
searchForm.addEventListener("submit", handleSearch);