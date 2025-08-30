import React from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { processForecastData, getWeatherIcon, getTemperatureColor } from '../utils/api';

const ForecastContainer = styled(motion.div)`
  margin-bottom: 40px;
`;

const ForecastTitle = styled(motion.h3)`
  text-align: center;
  color: white;
  font-size: 2.5rem;
  margin-bottom: 30px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  font-weight: 700;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ForecastCards = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const ForecastCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 25px;
  text-align: center;
  box-shadow: 0 15px 40px rgba(0,0,0,0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 20px 20px 0 0;
  }
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 25px 60px rgba(0,0,0,0.15);
  }
`;

const Day = styled(motion.div)`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
`;

const Date = styled(motion.div)`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 15px;
  font-weight: 500;
`;

const WeatherIcon = styled(motion.div)`
  font-size: 2.5rem;
  margin-bottom: 15px;
  animation: float 3s ease-in-out infinite;
`;

const Temperature = styled(motion.div)`
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
`;

const TemperatureValue = styled.span`
  color: ${props => getTemperatureColor(props.temp)};
`;

const Description = styled(motion.div)`
  font-size: 0.9rem;
  color: #666;
  text-transform: capitalize;
  font-weight: 500;
`;

const Forecast = ({ forecastData }) => {
  if (!forecastData) return null;

  const dailyData = processForecastData(forecastData.list);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <ForecastContainer
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <ForecastTitle variants={titleVariants}>
        5-Day Forecast
      </ForecastTitle>
      
      <ForecastCards>
        {dailyData.map((day, index) => (
          <ForecastCard
            key={index}
            variants={cardVariants}
            whileHover={{ 
              y: -5,
              transition: { duration: 0.2 }
            }}
            custom={index}
          >
            <Day>{day.day}</Day>
            <Date>{day.date}</Date>
            <WeatherIcon>
              {getWeatherIcon(day.weather, day.description)}
            </WeatherIcon>
            <Temperature>
              <TemperatureValue temp={day.temp}>
                {Math.round(day.temp)}°C
              </TemperatureValue>
            </Temperature>
            <Description>{day.description}</Description>
          </ForecastCard>
        ))}
      </ForecastCards>
    </ForecastContainer>
  );
};

export default Forecast;
