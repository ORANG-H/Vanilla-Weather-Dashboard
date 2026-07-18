const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
const weatherForm = document.getElementById('weather-form');
const locationInput = document.getElementById('location-input');
const weatherResultDiv = document.getElementById('weather-result');

weatherForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const searchLocation = locationInput.value.trim();
  
  // 1. Geocoding API Endpoint (Finds Coordinates)
  const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchLocation)}&limit=1&appid=${apiKey}`;
  
  fetch(geoUrl)
    .then(response => response.json())
    .then(geoData => {
      if (geoData.length === 0) {
        alert('Location not found. Please try again.');
        return;
      }

       const { lat, lon, name, country } = geoData[0];
      
       const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
      
      // Fetch the actual weather data
      return fetch(weatherUrl)
        .then(res => res.json())
        .then(weatherData => {
          
          // 3. Update the Tailwind UI with real data
          document.getElementById('result-city').textContent = `${name}, ${country}`;
          document.getElementById('result-desc').textContent = weatherData.weather[0].description;
          document.getElementById('result-temp').textContent = `${Math.round(weatherData.main.temp)}°C`;
          document.getElementById('result-feels').textContent = `${Math.round(weatherData.main.feels_like)}°C`;
          document.getElementById('result-humidity').textContent = `${weatherData.main.humidity}%`;
          
           weatherResultDiv.classList.remove('hidden');
        });
    })
    .catch(error => {
      console.error('Error fetching weather lifecycle data:', error);
      alert('An error occurred while communicating with OpenWeather.');
    });
});