import { useState, useEffect, useCallback, useRef } from 'react';
import { weatherAPI } from '../utils/api';

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCity, setCurrentCity] = useState('');
  const [locationAttempted, setLocationAttempted] = useState(false);
  const isInitialized = useRef(false);

  // Get weather by city name
  const getWeatherByCity = useCallback(async (city) => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const [weather, forecast] = await Promise.all([
        weatherAPI.getCurrentWeather(city),
        weatherAPI.getForecast(city)
      ]);

      setWeatherData(weather);
      setForecastData(forecast);
      setCurrentCity(city);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Get weather by coordinates
  const getWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      const [weather, forecast] = await Promise.all([
        weatherAPI.getCurrentWeatherByCoords(lat, lon),
        weatherAPI.getForecastByCoords(lat, lon)
      ]);

      setWeatherData(weather);
      setForecastData(forecast);
      setCurrentCity(weather.name);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Get user's location
  const getUserLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      setLocationAttempted(true);
      return;
    }

    setLoading(true);
    setError(null);
    setLocationAttempted(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        getWeatherByCoords(latitude, longitude);
      },
      (err) => {
        console.log('Location error:', err);
        let errorMessage = 'Unable to get your location. Please search for a city manually.';
        
        if (err.code === 1) {
          errorMessage = 'Location permission denied. Please search for a city manually.';
        } else if (err.code === 2) {
          errorMessage = 'Location unavailable. Please search for a city manually.';
        } else if (err.code === 3) {
          errorMessage = 'Location request timed out. Please search for a city manually.';
        }
        
        setError(errorMessage);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  }, [getWeatherByCoords]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Refresh weather data
  const refreshWeather = useCallback(() => {
    if (currentCity) {
      getWeatherByCity(currentCity);
    } else if (locationAttempted) {
      // Don't auto-refresh if location failed
      return;
    } else {
      getUserLocation();
    }
  }, [currentCity, getWeatherByCity, getUserLocation, locationAttempted]);

  // Initialize with default city if location fails
  const initializeWithDefaultCity = useCallback(() => {
    if (!weatherData && !loading && locationAttempted && !currentCity) {
      getWeatherByCity('London'); // Default city
    }
  }, [weatherData, loading, locationAttempted, currentCity, getWeatherByCity]);

  // Auto-refresh every 30 minutes (only if we have data)
  useEffect(() => {
    if (!currentCity) return;
    
    const interval = setInterval(() => {
      refreshWeather();
    }, 30 * 60 * 1000); // 30 minutes

    return () => clearInterval(interval);
  }, [currentCity, refreshWeather]);

  // Initialize app (only once)
  useEffect(() => {
    if (!isInitialized.current && !weatherData && !loading && !locationAttempted) {
      isInitialized.current = true;
      getUserLocation();
    }
  }, [weatherData, loading, locationAttempted, getUserLocation]);

  // Set default city if location fails
  useEffect(() => {
    initializeWithDefaultCity();
  }, [initializeWithDefaultCity]);

  // Reset loading state if stuck
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (loading) {
        console.log('Loading timeout - resetting state');
        setLoading(false);
        if (!weatherData && !error) {
          setError('Request timed out. Please try again.');
        }
      }
    }, 15000); // 15 seconds timeout

    return () => clearTimeout(timeout);
  }, [loading, weatherData, error]);

  return {
    weatherData,
    forecastData,
    loading,
    error,
    currentCity,
    getWeatherByCity,
    getWeatherByCoords,
    getUserLocation,
    clearError,
    refreshWeather
  };
};
