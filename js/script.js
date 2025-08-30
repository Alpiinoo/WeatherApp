// Weather App JavaScript
class WeatherApp {
    constructor() {
        this.apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key
        this.baseUrl = 'https://api.openweathermap.org/data/2.5';
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupDefaultCity();
    }

    bindEvents() {
        const searchBtn = document.getElementById('searchBtn');
        const cityInput = document.getElementById('cityInput');

        searchBtn.addEventListener('click', () => this.searchWeather());
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchWeather();
            }
        });
    }

    async setupDefaultCity() {
        // Try to get user's location or use a default city
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.getWeatherByCoords(position.coords.latitude, position.coords.longitude);
                },
                () => {
                    this.getWeatherByCity('London'); // Default city
                }
            );
        } else {
            this.getWeatherByCity('London'); // Default city
        }
    }

    async searchWeather() {
        const cityInput = document.getElementById('cityInput');
        const city = cityInput.value.trim();

        if (city) {
            await this.getWeatherByCity(city);
        }
    }

    async getWeatherByCity(city) {
        this.showLoading(true);
        this.hideError();

        try {
            const weatherData = await this.fetchWeatherData(city);
            const forecastData = await this.fetchForecastData(city);
            
            this.updateWeatherUI(weatherData);
            this.updateForecastUI(forecastData);
            this.showWeatherContainer();
        } catch (error) {
            this.showError('City not found. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }

    async getWeatherByCoords(lat, lon) {
        this.showLoading(true);
        this.hideError();

        try {
            const weatherData = await this.fetchWeatherDataByCoords(lat, lon);
            const forecastData = await this.fetchForecastDataByCoords(lat, lon);
            
            this.updateWeatherUI(weatherData);
            this.updateForecastUI(forecastData);
            this.showWeatherContainer();
        } catch (error) {
            this.showError('Unable to get weather data for your location.');
        } finally {
            this.showLoading(false);
        }
    }

    async fetchWeatherData(city) {
        const response = await fetch(
            `${this.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric&lang=en`
        );
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        return await response.json();
    }

    async fetchWeatherDataByCoords(lat, lon) {
        const response = await fetch(
            `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=en`
        );
        
        if (!response.ok) {
            throw new Error('Location not found');
        }
        
        return await response.json();
    }

    async fetchForecastData(city) {
        const response = await fetch(
            `${this.baseUrl}/forecast?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric&lang=en`
        );
        
        if (!response.ok) {
            throw new Error('Forecast not available');
        }
        
        return await response.json();
    }

    async fetchForecastDataByCoords(lat, lon) {
        const response = await fetch(
            `${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=en`
        );
        
        if (!response.ok) {
            throw new Error('Forecast not available');
        }
        
        return await response.json();
    }

    updateWeatherUI(data) {
        const cityName = document.getElementById('cityName');
        const dateTime = document.getElementById('dateTime');
        const temperature = document.getElementById('temperature');
        const weatherDescription = document.getElementById('weatherDescription');
        const weatherIcon = document.getElementById('weatherIcon');
        const feelsLike = document.getElementById('feelsLike');
        const humidity = document.getElementById('humidity');
        const windSpeed = document.getElementById('windSpeed');
        const visibility = document.getElementById('visibility');

        cityName.textContent = data.name + ', ' + data.sys.country;
        dateTime.textContent = this.formatDateTime(data.dt);
        temperature.textContent = Math.round(data.main.temp);
        weatherDescription.textContent = data.weather[0].description;
        weatherIcon.innerHTML = this.getWeatherIcon(data.weather[0].main, data.weather[0].description);
        feelsLike.textContent = Math.round(data.main.feels_like) + '°C';
        humidity.textContent = data.main.humidity + '%';
        windSpeed.textContent = Math.round(data.wind.speed * 3.6) + ' km/h'; // Convert m/s to km/h
        visibility.textContent = (data.visibility / 1000).toFixed(1) + ' km';
    }

    updateForecastUI(data) {
        const forecastCards = document.getElementById('forecastCards');
        const dailyData = this.processForecastData(data.list);
        
        forecastCards.innerHTML = '';
        
        dailyData.forEach(day => {
            const card = document.createElement('div');
            card.className = 'forecast-card';
            card.innerHTML = `
                <div class="day">${day.day}</div>
                <div class="date">${day.date}</div>
                <div class="icon">${this.getWeatherIcon(day.weather, day.description)}</div>
                <div class="temp">${Math.round(day.temp)}°C</div>
                <div class="description">${day.description}</div>
            `;
            forecastCards.appendChild(card);
        });
    }

    processForecastData(list) {
        const dailyData = [];
        const seenDays = new Set();
        
        list.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dayKey = date.toDateString();
            
            if (!seenDays.has(dayKey) && dailyData.length < 5) {
                seenDays.add(dayKey);
                dailyData.push({
                    day: date.toLocaleDateString('en-US', { weekday: 'short' }),
                    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                    temp: item.main.temp,
                    weather: item.weather[0].main,
                    description: item.weather[0].description
                });
            }
        });
        
        return dailyData;
    }

    getWeatherIcon(weather, description) {
        const icons = {
            'Clear': 'fas fa-sun',
            'Clouds': 'fas fa-cloud',
            'Rain': 'fas fa-cloud-rain',
            'Drizzle': 'fas fa-cloud-drizzle',
            'Thunderstorm': 'fas fa-bolt',
            'Snow': 'fas fa-snowflake',
            'Mist': 'fas fa-smog',
            'Smoke': 'fas fa-smog',
            'Haze': 'fas fa-smog',
            'Dust': 'fas fa-smog',
            'Fog': 'fas fa-smog',
            'Sand': 'fas fa-smog',
            'Ash': 'fas fa-smog',
            'Squall': 'fas fa-wind',
            'Tornado': 'fas fa-wind'
        };
        
        // Special cases for different weather conditions
        if (weather === 'Clouds' && description.includes('scattered')) {
            return '<i class="fas fa-cloud-sun"></i>';
        } else if (weather === 'Rain' && description.includes('light')) {
            return '<i class="fas fa-cloud-drizzle"></i>';
        } else if (weather === 'Rain' && description.includes('heavy')) {
            return '<i class="fas fa-cloud-showers-heavy"></i>';
        }
        
        return `<i class="${icons[weather] || 'fas fa-cloud'}"></i>`;
    }

    formatDateTime(timestamp) {
        const date = new Date(timestamp * 1000);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        loading.style.display = show ? 'block' : 'none';
    }

    showError(message) {
        const error = document.getElementById('error');
        const errorMessage = document.getElementById('errorMessage');
        errorMessage.textContent = message;
        error.style.display = 'block';
    }

    hideError() {
        const error = document.getElementById('error');
        error.style.display = 'none';
    }

    showWeatherContainer() {
        const weatherContainer = document.getElementById('weatherContainer');
        const forecastContainer = document.getElementById('forecastContainer');
        weatherContainer.style.display = 'block';
        forecastContainer.style.display = 'block';
    }
}

// Initialize the weather app
document.addEventListener('DOMContentLoaded', () => {
    const weatherApp = new WeatherApp();
    
    // Add some interactive features
    const weatherCard = document.querySelector('.weather-card');
    if (weatherCard) {
        weatherCard.addEventListener('mouseenter', () => {
            weatherCard.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        weatherCard.addEventListener('mouseleave', () => {
            weatherCard.style.transform = 'translateY(0) scale(1)';
        });
    }
});

// Add smooth scrolling and additional animations
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.header');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const cityInput = document.getElementById('cityInput');
        cityInput.blur();
    }
});

// Add touch gestures for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - could refresh weather
            console.log('Swipe up detected');
        } else {
            // Swipe down - could show more details
            console.log('Swipe down detected');
        }
    }
}
