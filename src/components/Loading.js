import React from 'react';
import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';
import styled from 'styled-components';

const LoadingContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  color: white;
  text-align: center;
`;

const SpinnerContainer = styled(motion.div)`
  position: relative;
  width: 80px;
  height: 80px;
  margin-bottom: 20px;
`;

const Spinner = styled(motion.div)`
  width: 100%;
  height: 100%;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top: 4px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
`;

const LoadingText = styled(motion.p)`
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 10px;
  opacity: 0.9;
`;

const LoadingSubtext = styled(motion.p)`
  font-size: 0.9rem;
  opacity: 0.7;
  font-weight: 300;
`;

const WeatherIcons = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 2rem;
  animation: float 2s ease-in-out infinite;
`;

const Loading = ({ message = "Loading weather data..." }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2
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

  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  const weatherIcons = ['☀️', '☁️', '🌧️', '❄️', '🌈'];
  const randomIcon = weatherIcons[Math.floor(Math.random() * weatherIcons.length)];

  return (
    <LoadingContainer
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <SpinnerContainer variants={itemVariants}>
        <Spinner variants={spinnerVariants} animate="animate" />
        <WeatherIcons
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {randomIcon}
        </WeatherIcons>
      </SpinnerContainer>
      
      <LoadingText variants={itemVariants}>
        {message}
      </LoadingText>
      
      <LoadingSubtext variants={itemVariants}>
        Please wait while we fetch the latest weather information...
      </LoadingSubtext>
    </LoadingContainer>
  );
};

export default Loading;
