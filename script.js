const API_KEY = '96d5a55eee584f1a84c64233253105';
const searchBtn = document.getElementById('search-btn');
const locationInput = document.getElementById('location-input');
const weatherInfo = document.getElementById('weather-info');

searchBtn.addEventListener('click', getWeather);
locationInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWeather();
    }
});

async function getWeather() {
    const location = locationInput.value.trim();
    
    if (!location) {
        showError('Please enter a location');
        return;
    }

    try {
        const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${location}&aqi=yes`);
        const data = await response.json();

        if (data.error) {
            showError(data.error.message);
            return;
        }

        displayWeather(data);
    } catch (error) {
        showError('Failed to fetch weather data. Please try again.');
    }
}

function displayWeather(data) {
    const { location, current } = data;
    
    const weatherHTML = `
        <div class="weather-card">
            <h2>${location.name}, ${location.country}</h2>
            <p>${location.localtime}</p>
            <div class="weather-details">
                <div class="weather-detail">
                    <h3>Temperature</h3>
                    <p>${current.temp_c}°C / ${current.temp_f}°F</p>
                </div>
                <div class="weather-detail">
                    <h3>Condition</h3>
                    <p>${current.condition.text}</p>
                </div>
                <div class="weather-detail">
                    <h3>Humidity</h3>
                    <p>${current.humidity}%</p>
                </div>
                <div class="weather-detail">
                    <h3>Wind</h3>
                    <p>${current.wind_kph} km/h</p>
                </div>
            </div>
        </div>
    `;

    weatherInfo.innerHTML = weatherHTML;
}

function showError(message) {
    weatherInfo.innerHTML = `<p class="error-message">${message}</p>`;
} 