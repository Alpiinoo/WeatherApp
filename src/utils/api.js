import axios from 'axios';

const API_KEY = process.env.REACT_APP_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  params: {
    appid: API_KEY,
    units: 'metric',
    lang: 'en'
  }
});

export const weatherAPI = {
  getCurrentWeather: async (city) => {
    try {
      const response = await api.get('/weather', {
        params: { q: city }
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      }
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data');
    }
  },

  getCurrentWeatherByCoords: async (lat, lon) => {
    try {
      const response = await api.get('/weather', {
        params: { lat, lon }
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      }
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data');
    }
  },

  getForecast: async (city) => {
    try {
      const response = await api.get('/forecast', {
        params: { q: city }
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      }
      throw new Error(error.response?.data?.message || 'Failed to fetch forecast data');
    }
  },

  getForecastByCoords: async (lat, lon) => {
    try {
      const response = await api.get('/forecast', {
        params: { lat, lon }
      });
      return response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      }
      throw new Error(error.response?.data?.message || 'Failed to fetch forecast data');
    }
  }
};

export const weatherIcons = {
  'Clear': '☀️',
  'Clouds': '☁️',
  'Rain': '🌧️',
  'Drizzle': '🌦️',
  'Thunderstorm': '⛈️',
  'Snow': '❄️',
  'Mist': '🌫️',
  'Smoke': '🌫️',
  'Haze': '🌫️',
  'Dust': '🌫️',
  'Fog': '🌫️',
  'Sand': '🌫️',
  'Ash': '🌫️',
  'Squall': '💨',
  'Tornado': '🌪️'
};

export const getWeatherIcon = (weather, description = '') => {
  const icon = weatherIcons[weather] || '🌤️';
  
  if (weather === 'Clouds' && description.includes('scattered')) {
    return '⛅';
  } else if (weather === 'Rain' && description.includes('light')) {
    return '🌦️';
  } else if (weather === 'Rain' && description.includes('heavy')) {
    return '🌧️';
  }
  
  return icon;
};

export const formatDateTime = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
};

export const processForecastData = (list) => {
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
        description: item.weather[0].description,
        icon: item.weather[0].icon
      });
    }
  });
  
  return dailyData;
};

export const convertWindSpeed = (speed) => {
  return Math.round(speed * 3.6);
};

export const convertVisibility = (visibility) => {
  return (visibility / 1000).toFixed(1);
};

export const getTemperatureColor = (temp) => {
  if (temp < 0) return '#4A90E2';
  if (temp < 15) return '#87CEEB';
  if (temp < 25) return '#FFD700';
  if (temp < 35) return '#FF8C00';
  return '#FF4500';
};
