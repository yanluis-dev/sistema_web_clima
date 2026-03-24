import React, { useState, useEffect } from 'react';
import { AlertCircle, Cloud } from 'lucide-react';
import { WeatherData, ForecastData } from './types/weather';
import { weatherApi } from './utils/weatherApi';
import WeatherSearch from './components/WeatherSearch';
import CurrentWeather from './components/CurrentWeather';
import WeatherForecast from './components/WeatherForecast';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [cityName, setCityName] = useState<string>('');

  // Check if API key is configured
  const isApiConfigured = !weatherApi.getCurrentWeather.toString().includes('YOUR_OPENWEATHERMAP_API_KEY');

  const loadWeatherData = async (lat: number, lon: number, name?: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherApi.getCurrentWeather(lat, lon),
        weatherApi.getForecast(lat, lon)
      ]);
      
      setWeather(weatherData);
      setForecast(forecastData);
      setCityName(name || `${weatherData.name}, ${weatherData.sys.country}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleCurrentLocation = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const { weather: weatherData, forecast: forecastData } = await weatherApi.getCurrentLocationWeather();
      setWeather(weatherData);
      setForecast(forecastData);
      setCityName(`${weatherData.name}, ${weatherData.sys.country}`);
    } catch (err) {
      setError('Unable to get your location. Please search for a city instead.');
    } finally {
      setLoading(false);
    }
  };

  // Load user's location on app start
  useEffect(() => {
    if (isApiConfigured) {
      handleCurrentLocation();
    }
  }, [isApiConfigured]);

  const getBackgroundGradient = () => {
    if (!weather) return 'from-blue-600 to-purple-700';
    
    const condition = weather.weather[0].main.toLowerCase();
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 18;
    
    if (isNight) {
      return 'from-indigo-900 via-purple-900 to-pink-800';
    }
    
    switch (condition) {
      case 'clear':
        return 'from-blue-400 via-blue-500 to-blue-600';
      case 'clouds':
        return 'from-gray-500 via-gray-600 to-gray-700';
      case 'rain':
        return 'from-gray-600 via-blue-700 to-indigo-800';
      case 'snow':
        return 'from-gray-300 via-blue-400 to-indigo-500';
      case 'thunderstorm':
        return 'from-gray-800 via-purple-900 to-indigo-900';
      default:
        return 'from-blue-600 to-purple-700';
    }
  };

  if (!isApiConfigured) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 max-w-md w-full text-center">
          <AlertCircle className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-4">API Key Required</h1>
          <p className="text-white/80 mb-6">
            To use this weather app, you need to:
          </p>
          <ol className="text-left text-white/70 text-sm space-y-2 mb-6">
            <li>1. Sign up for a free account at <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">OpenWeatherMap</a></li>
            <li>2. Get your API key</li>
            <li>3. Replace 'YOUR_OPENWEATHERMAP_API_KEY' in src/utils/weatherApi.ts</li>
          </ol>
          <p className="text-white/60 text-sm">
            The free tier includes 60 calls/minute and 1,000,000 calls/month.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundGradient()} transition-all duration-1000`}>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Cloud className="h-8 w-8 text-white" />
              <h1 className="text-4xl font-bold text-white">Clima</h1>
            </div>
            <p className="text-white/70">Beautiful weather, beautifully presented</p>
          </div>

          {/* Search */}
          <div className="mb-8">
            <WeatherSearch
              onCitySelect={loadWeatherData}
              onCurrentLocation={handleCurrentLocation}
              isLoading={loading}
            />
          </div>

          {/* Error State */}
          {error && (
            <div className="bg-red-500/10 backdrop-blur-md rounded-xl border border-red-500/20 p-4 mb-8">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <p className="text-red-200">{error}</p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="text-center py-12">
              <LoadingSpinner size="lg" text="Loading weather data..." />
            </div>
          )}

          {/* Weather Content */}
          {!loading && weather && forecast && (
            <div className="space-y-6">
              <CurrentWeather 
                weather={weather} 
                unit={unit}
                onUnitChange={setUnit}
              />
              <WeatherForecast 
                forecast={forecast} 
                unit={unit}
              />
            </div>
          )}

          {/* Empty State */}
          {!loading && !weather && !error && (
            <div className="text-center py-12">
              <Cloud className="h-16 w-16 text-white/40 mx-auto mb-4" />
              <p className="text-white/60">Search for a city or use your current location to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;