import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Droplets, Wind, Eye, MapPin, Clock } from 'lucide-react';
import styled from 'styled-components';
import { getWeatherIcon, formatDateTime, convertWindSpeed, convertVisibility, getTemperatureColor } from '../utils/api';

const CardContainer = styled(motion.div)`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 25px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    padding: 25px;
  }
`;

const WeatherHeader = styled(motion.div)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }
`;

const LocationInfo = styled.div`
  flex: 1;
`;

const CityName = styled(motion.h2)`
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  gap: 10px;
  
  @media (max-width: 768px) {
    font-size: 2rem;
    justify-content: center;
  }
`;

const DateTime = styled(motion.p)`
  color: #666;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 8px;
  
  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const WeatherIcon = styled(motion.div)`
  font-size: 4rem;
  animation: float 3s ease-in-out infinite;
  
  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

const WeatherMain = styled(motion.div)`
  text-align: center;
  margin-bottom: 40px;
`;

const Temperature = styled(motion.div)`
  font-size: 4rem;
  font-weight: 800;
  color: #333;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  
  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

const TemperatureValue = styled.span`
  color: ${props => getTemperatureColor(props.temp)};
`;

const WeatherDescription = styled(motion.div)`
  font-size: 1.3rem;
  color: #666;
  text-transform: capitalize;
  font-weight: 500;
`;

const WeatherDetails = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const DetailItem = styled(motion.div)`
  display: flex;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 15px;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.5);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  }
`;

const DetailIcon = styled.div`
  font-size: 1.5rem;
  color: #667eea;
  margin-right: 15px;
  width: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const DetailContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const DetailLabel = styled.span`
  font-size: 0.9rem;
  color: #666;
  font-weight: 500;
  margin-bottom: 5px;
`;

const DetailValue = styled.span`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
`;

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const {
    name,
    sys,
    dt,
    main,
    weather,
    wind,
    visibility
  } = weatherData;

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const temperatureVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <CardContainer
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <WeatherHeader>
        <LocationInfo>
          <CityName variants={itemVariants}>
            <MapPin size={24} color="#667eea" />
            {name}, {sys.country}
          </CityName>
          <DateTime variants={itemVariants}>
            <Clock size={16} />
            {formatDateTime(dt)}
          </DateTime>
        </LocationInfo>
        
        <WeatherIcon variants={itemVariants}>
          {getWeatherIcon(weather[0].main, weather[0].description)}
        </WeatherIcon>
      </WeatherHeader>

      <WeatherMain>
        <Temperature variants={temperatureVariants}>
          <TemperatureValue temp={main.temp}>
            {Math.round(main.temp)}°C
          </TemperatureValue>
        </Temperature>
        <WeatherDescription variants={itemVariants}>
          {weather[0].description}
        </WeatherDescription>
      </WeatherMain>

      <WeatherDetails>
        <DetailItem variants={itemVariants} whileHover={{ y: -2 }}>
          <DetailIcon>
            <Thermometer size={20} />
          </DetailIcon>
          <DetailContent>
            <DetailLabel>Feels Like</DetailLabel>
            <DetailValue>{Math.round(main.feels_like)}°C</DetailValue>
          </DetailContent>
        </DetailItem>

        <DetailItem variants={itemVariants} whileHover={{ y: -2 }}>
          <DetailIcon>
            <Droplets size={20} />
          </DetailIcon>
          <DetailContent>
            <DetailLabel>Humidity</DetailLabel>
            <DetailValue>{main.humidity}%</DetailValue>
          </DetailContent>
        </DetailItem>

        <DetailItem variants={itemVariants} whileHover={{ y: -2 }}>
          <DetailIcon>
            <Wind size={20} />
          </DetailIcon>
          <DetailContent>
            <DetailLabel>Wind Speed</DetailLabel>
            <DetailValue>{convertWindSpeed(wind.speed)} km/h</DetailValue>
          </DetailContent>
        </DetailItem>

        <DetailItem variants={itemVariants} whileHover={{ y: -2 }}>
          <DetailIcon>
            <Eye size={20} />
          </DetailIcon>
          <DetailContent>
            <DetailLabel>Visibility</DetailLabel>
            <DetailValue>{convertVisibility(visibility)} km</DetailValue>
          </DetailContent>
        </DetailItem>
      </WeatherDetails>
    </CardContainer>
  );
};

export default WeatherCard;
