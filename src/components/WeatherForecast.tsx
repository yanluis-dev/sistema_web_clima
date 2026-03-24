import React from 'react';
import { 
  Cloud, 
  Sun, 
  CloudRain, 
  CloudSnow, 
  Zap,
  Droplets,
  Wind
} from 'lucide-react';
import { ForecastData } from '../types/weather';

interface WeatherForecastProps {
  forecast: ForecastData;
  unit: 'C' | 'F';
}

const WeatherForecast: React.FC<WeatherForecastProps> = ({ forecast, unit }) => {
  const getWeatherIcon = (weatherMain: string, iconCode: string, size = 'h-6 w-6') => {
    switch (weatherMain.toLowerCase()) {
      case 'clear':
        return <Sun className={`${size} text-yellow-300`} />;
      case 'clouds':
        return <Cloud className={`${size} text-gray-300`} />;
      case 'rain':
        return <CloudRain className={`${size} text-blue-300`} />;
      case 'snow':
        return <CloudSnow className={`${size} text-white`} />;
      case 'thunderstorm':
        return <Zap className={`${size} text-yellow-300`} />;
      default:
        return <Sun className={`${size} text-yellow-300`} />;
    }
  };

  const convertTemp = (temp: number) => {
    return unit === 'F' ? (temp * 9/5) + 32 : temp;
  };

  // Group forecast by day
  const dailyForecast = forecast.list.reduce((acc: any, item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {});

  const next5Days = Object.entries(dailyForecast).slice(0, 5);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
      <h3 className="text-xl font-bold text-white mb-6">5-Day Forecast</h3>
      
      <div className="space-y-4">
        {next5Days.map(([date, dayData]: [string, any]) => {
          const dayName = new Date(date).toLocaleDateString([], { weekday: 'long' });
          const isToday = new Date(date).toDateString() === new Date().toDateString();
          
          // Calculate min/max temps for the day
          const temps = dayData.map((item: any) => item.main.temp);
          const minTemp = Math.round(convertTemp(Math.min(...temps)));
          const maxTemp = Math.round(convertTemp(Math.max(...temps)));
          
          // Use midday weather for the day's primary condition
          const mainWeather = dayData.find((item: any) => 
            new Date(item.dt * 1000).getHours() === 12
          ) || dayData[Math.floor(dayData.length / 2)];

          return (
            <div key={date} className="bg-white/5 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {getWeatherIcon(mainWeather.weather[0].main, mainWeather.weather[0].icon)}
                  <div>
                    <div className="text-white font-medium">
                      {isToday ? 'Today' : dayName}
                    </div>
                    <div className="text-white/60 text-sm capitalize">
                      {mainWeather.weather[0].description}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-bold text-lg">
                    {maxTemp}°
                  </div>
                  <div className="text-white/60 text-sm">
                    {minTemp}°
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Droplets className="h-3 w-3 text-white/60" />
                    <span className="text-white/70">{Math.round(mainWeather.pop * 100)}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Wind className="h-3 w-3 text-white/60" />
                    <span className="text-white/70">{Math.round(mainWeather.wind.speed * 3.6)} km/h</span>
                  </div>
                </div>
                <div className="text-white/60">
                  {Math.round(mainWeather.main.humidity)}% humidity
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Hourly forecast for today */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <h4 className="text-lg font-semibold text-white mb-4">Today's Hourly Forecast</h4>
        <div className="flex space-x-4 overflow-x-auto pb-2">
          {forecast.list.slice(0, 8).map((item, index) => {
            const time = new Date(item.dt * 1000).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            });
            const temp = Math.round(convertTemp(item.main.temp));
            
            return (
              <div key={index} className="flex-shrink-0 bg-white/5 rounded-lg p-3 text-center min-w-[80px]">
                <div className="text-white/60 text-xs mb-2">{time}</div>
                <div className="flex justify-center mb-2">
                  {getWeatherIcon(item.weather[0].main, item.weather[0].icon, 'h-5 w-5')}
                </div>
                <div className="text-white font-medium">{temp}°</div>
                <div className="text-white/60 text-xs mt-1">
                  {Math.round(item.pop * 100)}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeatherForecast;