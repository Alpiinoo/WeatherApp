import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search as SearchIcon, MapPin, Loader } from 'lucide-react';
import styled from 'styled-components';

const SearchContainer = styled(motion.div)`
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
  position: relative;
`;

const SearchBox = styled(motion.div)`
  display: flex;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50px;
  padding: 5px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.3);
  }
  
  &:focus-within {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.3);
    border-color: rgba(102, 126, 234, 0.5);
  }
`;

const SearchInput = styled(motion.input)`
  border: none;
  outline: none;
  padding: 15px 25px;
  font-size: 1.1rem;
  background: transparent;
  width: 300px;
  border-radius: 50px 0 0 50px;
  font-family: 'Poppins', sans-serif;
  
  &::placeholder {
    color: #999;
    font-weight: 400;
  }
  
  @media (max-width: 768px) {
    width: 250px;
    font-size: 1rem;
  }
  
  @media (max-width: 480px) {
    width: 200px;
  }
`;

const SearchButton = styled(motion.button)`
  border: none;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 15px 25px;
  border-radius: 0 50px 50px 0;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 60px;
  
  &:hover {
    background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
    transform: scale(1.05);
  }
  
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const LocationButton = styled(motion.button)`
  border: none;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 15px 20px;
  border-radius: 50px;
  cursor: pointer;
  margin-left: 15px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
  }
  
  @media (max-width: 768px) {
    padding: 12px 15px;
    font-size: 0.9rem;
  }
`;

const ErrorMessage = styled(motion.div)`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(220, 53, 69, 0.9);
  color: white;
  padding: 10px 20px;
  border-radius: 10px;
  margin-top: 10px;
  backdrop-filter: blur(10px);
  font-size: 0.9rem;
  font-weight: 500;
  z-index: 10;
`;

const Search = ({ onSearch, onLocationClick, loading, error, clearError }) => {
  const [city, setCity] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (city.trim() && !isSearching) {
      setIsSearching(true);
      try {
        await onSearch(city.trim());
      } finally {
        setIsSearching(false);
      }
    }
  };

  const handleInputChange = (e) => {
    setCity(e.target.value);
    if (error) clearError();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const handleLocationClick = async () => {
    if (!isSearching) {
      setIsSearching(true);
      try {
        await onLocationClick();
      } finally {
        setIsSearching(false);
      }
    }
  };

  const showLoading = loading || isSearching;

  return (
    <SearchContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <SearchBox
        whileHover={{ y: -2 }}
        whileFocus={{ y: -2 }}
      >
        <SearchInput
          type="text"
          value={city}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="Enter city name..."
          disabled={showLoading}
          initial={{ width: 0 }}
          animate={{ width: 'auto' }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
        
        <SearchButton
          type="submit"
          onClick={handleSubmit}
          disabled={showLoading || !city.trim()}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {showLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Loader size={20} className="animate-spin" />
              </motion.div>
            ) : (
              <motion.div
                key="search"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <SearchIcon size={20} />
              </motion.div>
            )}
          </AnimatePresence>
        </SearchButton>
      </SearchBox>

      <LocationButton
        onClick={handleLocationClick}
        disabled={showLoading}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <MapPin size={18} />
        <span>My Location</span>
      </LocationButton>

      <AnimatePresence>
        {error && (
          <ErrorMessage
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {error}
          </ErrorMessage>
        )}
      </AnimatePresence>
    </SearchContainer>
  );
};

export default Search;
