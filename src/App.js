import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import Header from './components/Header';
import Search from './components/Search';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import Loading from './components/Loading';
import { useWeather } from './hooks/useWeather';

const AppContainer = styled(motion.div)`
  min-height: 100vh;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 15px;
  }
`;

const WelcomeMessage = styled(motion.div)`
  text-align: center;
  color: white;
  margin: 100px 0;
  
  h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 20px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    
    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }
  
  p {
    font-size: 1.2rem;
    opacity: 0.9;
    font-weight: 300;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;
    
    @media (max-width: 768px) {
      font-size: 1.1rem;
    }
  }
`;

const WeatherIcon = styled(motion.div)`
  font-size: 4rem;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
`;

const App = () => {
  const {
    weatherData,
    forecastData,
    loading,
    error,
    currentCity,
    getWeatherByCity,
    getUserLocation,
    clearError
  } = useWeather();

  const handleSearch = async (city) => {
    try {
      await getWeatherByCity(city);
    } catch (err) {
      console.error('Search error:', err);
    }
  };

  const handleLocationClick = async () => {
    try {
      await getUserLocation();
    } catch (err) {
      console.error('Location error:', err);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  return (
    <AppContainer
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Header />
      
      <Search
        onSearch={handleSearch}
        onLocationClick={handleLocationClick}
        loading={loading}
        error={error}
        clearError={clearError}
      />

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Loading />
          </motion.div>
        )}

        {!loading && !weatherData && !error && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <WelcomeMessage>
              <WeatherIcon
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                🌤️
              </WeatherIcon>
              <h2>Welcome to Weather Forecast</h2>
              <p>
                Get accurate weather information for any location worldwide. 
                Search for a city or use your current location to see the weather.
              </p>
            </WelcomeMessage>
          </motion.div>
        )}

        {!loading && weatherData && (
          <motion.div
            key="weather"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <WeatherCard weatherData={weatherData} />
          </motion.div>
        )}

        {!loading && forecastData && (
          <motion.div
            key="forecast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Forecast forecastData={forecastData} />
          </motion.div>
        )}
      </AnimatePresence>
    </AppContainer>
  );
};

export default App;
