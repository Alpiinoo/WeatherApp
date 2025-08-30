# 🌤️ Weather App

<img width="1524" alt="image" src="https://github.com/user-attachments/assets/9b1ca115-83df-4fe3-9563-24bd60d410ec" />



A modern weather application built with React, featuring smooth animations, clean UI design, and real-time weather data from OpenWeatherMap API.

## ✨ Features

- 🌍 **Real-time Weather Data**: Get current weather and 5-day forecasts
- 📍 **Location Detection**: Automatic location detection with manual city search
- 🎨 **Beautiful Animations**: Smooth transitions using Framer Motion
- 📱 **Responsive Design**: Works perfectly on all devices
- 🌈 **Dynamic Colors**: Temperature-based color coding
- 🔄 **Auto-refresh**: Updates weather data every 30 minutes
- 🎯 **Error Handling**: Graceful error messages and fallbacks

## 🚀 Quick Start

### 1. Get Your API Key

**You need to get a free API key from OpenWeatherMap:**

1. Go to [OpenWeatherMap API](https://openweathermap.org/api)
2. Click "Get API Key" or "Sign Up"
3. Create a free account
4. Go to "My API Keys" section
5. Copy your API key

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Key

**Option A: Using .env file (Recommended)**
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` file and replace `your_api_key_here` with your actual API key:
   ```
   REACT_APP_API_KEY=your_actual_api_key_here
   ```

**Option B: Direct file editing**
Open `src/utils/api.js` and replace the API key:
```javascript
const API_KEY = 'your_actual_api_key_here'; // Replace this!
```

### 4. Start the Application

```bash
npm start
```

The app will open at `http://localhost:3000`

## 🎨 Design Features

- **Glassmorphism**: Semi-transparent cards with backdrop blur
- **Gradient Backgrounds**: Beautiful animated gradients
- **Smooth Animations**: Page transitions and hover effects
- **Modern Icons**: Lucide React icons for clean design
- **Responsive Layout**: Adapts to all screen sizes

## 📱 Usage

1. **Search by City**: Type a city name and press Enter
2. **Use My Location**: Click "My Location" button for automatic detection
3. **View Forecast**: See 5-day weather predictions
4. **Auto-refresh**: Data updates automatically every 30 minutes

## 🛠️ Technical Stack

- **React 18**: Modern React with hooks
- **Framer Motion**: Production-ready animations
- **Styled Components**: CSS-in-JS styling
- **Axios**: HTTP client for API calls
- **Lucide React**: Beautiful SVG icons
- **OpenWeatherMap API**: Weather data provider

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.js       # App header with animations
│   ├── Search.js       # Search input and location button
│   ├── WeatherCard.js  # Current weather display
│   ├── Forecast.js     # 5-day forecast
│   └── Loading.js      # Loading animation
├── hooks/              # Custom React hooks
│   └── useWeather.js   # Weather data management
├── utils/              # Utility functions
│   └── api.js          # API configuration and helpers
├── styles/             # Global styles
│   └── global.css      # Global CSS and animations
└── App.js              # Main application component
```

## 🔧 Customization

### Colors
Edit `src/styles/global.css` to change the color scheme:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Animations
Modify animation settings in components using Framer Motion:

```javascript
const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};
```

## 🐛 Troubleshooting

### API Key Issues
- Make sure you've set up your API key in `.env` file
- Check that your API key is active in your OpenWeatherMap account
- Free accounts have a limit of 1000 calls per day

### Location Issues
- Allow location permissions in your browser
- Try searching for a city manually if location fails
- Check if you're using HTTPS (required for geolocation)

### Port Issues
If port 3000 is busy:
```bash
# Stop the current process
Ctrl + C

# Or kill Node.js processes
taskkill /f /im node.exe

# Start again
npm start
```

## 📄 License

MIT License - feel free to use this project for learning and development!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify your API key is correct
3. Make sure all dependencies are installed
4. Try clearing your browser cache

---

**Happy Weather Forecasting! 🌤️✨**
