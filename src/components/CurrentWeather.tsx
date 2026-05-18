import React from 'react';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge, 
  Sunrise, 
  Sunset,
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Zap
} from 'lucide-react';
import { WeatherData } from '../types/weather';

interface CurrentWeatherProps {
  weather: WeatherData;
  unit: 'C' | 'F';
  onUnitChange: (unit: 'C' | 'F') => void;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather, unit, onUnitChange }) => {
  const getWeatherIcon = (weatherMain: string, iconCode: string) => {
    const isDay = iconCode.includes('d');
    
    switch (weatherMain.toLowerCase()) {
      case 'clear':
        return <Sun className="h-16 w-16 text-blue-400" />;
      case 'clouds':
        return <Cloud className="h-16 w-16 text-blue-300" />;
      case 'rain':
        return <CloudRain className="h-16 w-16 text-blue-500" />;
      case 'snow':
        return <CloudSnow className="h-16 w-16 text-blue-200" />;
      case 'thunderstorm':
        return <Zap className="h-16 w-16 text-blue-600" />;
      default:
        return <Sun className="h-16 w-16 text-blue-400" />;
    }
  };

  const convertTemp = (temp: number) => {
    return unit === 'F' ? (temp * 9/5) + 32 : temp;
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const currentTemp = Math.round(convertTemp(weather.main.temp));
  const feelsLike = Math.round(convertTemp(weather.main.feels_like));
  const tempMin = Math.round(convertTemp(weather.main.temp_min));
  const tempMax = Math.round(convertTemp(weather.main.temp_max));

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{weather.name}</h2>
          <p className="text-gray-600">{weather.sys.country}</p>
          <p className="text-gray-500 text-sm">
            {new Date().toLocaleDateString([], { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <div className="flex space-x-1 bg-blue-50 rounded-lg p-1">
          <button
            onClick={() => onUnitChange('C')}
            className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
              unit === 'C' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-600 hover:text-gray-800 hover:bg-blue-100'
            }`}
          >
            °C
          </button>
          <button
            onClick={() => onUnitChange('F')}
            className={`px-3 py-1 rounded text-sm font-medium transition-all duration-200 ${
              unit === 'F' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-600 hover:text-gray-800 hover:bg-blue-100'
            }`}
          >
            °F
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          {getWeatherIcon(weather.weather[0].main, weather.weather[0].icon)}
          <div>
            <div className="text-5xl font-bold text-gray-800">{currentTemp}°</div>
            <div className="text-gray-600 capitalize">{weather.weather[0].description}</div>
            <div className="text-gray-500 text-sm">Feels like {feelsLike}°</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Thermometer className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600 text-xs uppercase tracking-wide">Min/Max</span>
          </div>
          <div className="text-gray-800 font-medium">{tempMin}° / {tempMax}°</div>
        </div>

        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Droplets className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600 text-xs uppercase tracking-wide">Humidity</span>
          </div>
          <div className="text-gray-800 font-medium">{weather.main.humidity}%</div>
        </div>

        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Wind className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600 text-xs uppercase tracking-wide">Wind</span>
          </div>
          <div className="text-gray-800 font-medium">{Math.round(weather.wind.speed * 3.6)} km/h</div>
        </div>

        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Eye className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600 text-xs uppercase tracking-wide">Visibility</span>
          </div>
          <div className="text-gray-800 font-medium">{Math.round(weather.visibility / 1000)} km</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Gauge className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600 text-xs uppercase tracking-wide">Pressure</span>
          </div>
          <div className="text-gray-800 font-medium">{weather.main.pressure} hPa</div>
        </div>

        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Sunrise className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600 text-xs uppercase tracking-wide">Sunrise</span>
          </div>
          <div className="text-gray-800 font-medium">{formatTime(weather.sys.sunrise)}</div>
        </div>

        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Sunset className="h-4 w-4 text-blue-600" />
            <span className="text-gray-600 text-xs uppercase tracking-wide">Sunset</span>
          </div>
          <div className="text-gray-800 font-medium">{formatTime(weather.sys.sunset)}</div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;