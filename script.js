// ✅ Replace with your OpenWeatherMap API key
const apiKey = "251a8c9015b05871d5156659592a590d";

// 🌍 Pre-added 50 cities
const cities = [
  "Mumbai","Delhi","Bangalore","Hyderabad","Chennai","Kolkata","Pune","Ahmedabad","Jaipur","Surat",
  "London","Paris","Berlin","Rome","Madrid","Amsterdam","Dublin","Vienna","Prague","Lisbon",
  "New York","Los Angeles","Chicago","Houston","San Francisco","Seattle","Boston","Miami","Atlanta","Dallas",
  "Tokyo","Seoul","Beijing","Shanghai","Bangkok","Singapore","Kuala Lumpur","Jakarta","Manila","Hong Kong",
  "Cairo","Dubai","Riyadh","Doha","Nairobi","Cape Town","Mexico City","Toronto","Sydney","Melbourne"
];

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherContainer = document.getElementById("weather-container");
const forecastContainer = document.getElementById("forecast-container");

// 🌍 Display weather for 50 cities on page load
async function loadInitialCities() {
    for (const city of cities) {
        await getWeather(city);
    }
}
loadInitialCities();

// 🔍 Search manually
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});

// 🌡️ Fetch current weather
async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === "404") {
            weatherContainer.innerHTML = `<p>❌ City "${city}" not found.</p>`;
            forecastContainer.innerHTML = "";
            return;
        }

        displayWeather(data);
        getForecast(city);

    } catch (error) {
        weatherContainer.innerHTML = `<p>⚠️ Error fetching weather data.</p>`;
    }
}

// Display current weather
function displayWeather(data) {
    const { name, main, weather, sys } = data;
    const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

    weatherContainer.innerHTML = `
        <h2>${name}, ${sys.country}</h2>
        <img src="${icon}" alt="${weather[0].description}">
        <p><b>${weather[0].description.toUpperCase()}</b></p>
        <p>🌡️ Temperature: ${main.temp}°C</p>
        <p>💧 Humidity: ${main.humidity}%</p>
    `;
}

// Fetch 5-day forecast
async function getForecast(city) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    forecastContainer.innerHTML = "<h3>📅 5-Day Forecast</h3>";

    const forecastList = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    forecastList.forEach(item => {
        const date = new Date(item.dt_txt).toDateString();
        const icon = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;

        forecastContainer.innerHTML += `
            <div class="forecast-card">
                <p>${date}</p>
                <img src="${icon}" alt="Weather icon">
                <p>${item.weather[0].description}</p>
                <p>${item.main.temp}°C</p>
            </div>
        `;
    });
}
