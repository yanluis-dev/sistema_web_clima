import { WeatherData, ForecastData, CitySearchResult } from '../types/weather';

const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Users will need to replace this
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export const weatherApi = {
  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    return response.json();
  },

  async getForecast(lat: number, lon: number): Promise<ForecastData> {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch forecast data');
    }
    
    return response.json();
  },

  async searchCities(query: string): Promise<CitySearchResult[]> {
    if (query.length < 2) return [];
    
    const response = await fetch(
      `${GEO_URL}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to search cities');
    }
    
    return response.json();
  },

  async getCurrentLocationWeather(): Promise<{ weather: WeatherData; forecast: ForecastData }> {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const [weather, forecast] = await Promise.all([
              this.getCurrentWeather(latitude, longitude),
              this.getForecast(latitude, longitude)
            ]);
            resolve({ weather, forecast });
          } catch (error) {
            reject(error);
          }
        },
        (error) => reject(error),
        { timeout: 10000 }
      );
    });
  }
};