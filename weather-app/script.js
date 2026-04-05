const API_KEY = "896b704ee7e9b90281f21326ab64af70"; // 

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const errorDiv = document.getElementById("error");
  const weatherInfo = document.getElementById("weatherInfo");

  // Hide previous results
  errorDiv.classList.add("hidden");
  weatherInfo.classList.add("hidden");

  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      errorDiv.classList.remove("hidden");
      return;
    }

    // Fill in the data
    document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("wind").textContent = `${data.wind.speed} m/s`;
    document.getElementById("feels").textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById("weatherIcon").src = 
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // Format date
    const now = new Date();
    document.getElementById("date").textContent = now.toDateString();

    weatherInfo.classList.remove("hidden");

  } catch (error) {
    errorDiv.classList.remove("hidden");
  }
}

// Allow pressing Enter to search
document.getElementById("cityInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") getWeather();
});