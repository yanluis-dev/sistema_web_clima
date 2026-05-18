import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { weatherApi } from '../utils/weatherApi';
import { CitySearchResult } from '../types/weather';

interface WeatherSearchProps {
  onCitySelect: (lat: number, lon: number, cityName: string) => void;
  onCurrentLocation: () => void;
  isLoading: boolean;
}

const WeatherSearch: React.FC<WeatherSearchProps> = ({ 
  onCitySelect, 
  onCurrentLocation,
  isLoading 
}) => {
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<CitySearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchCities = async () => {
      if (query.length < 2) {
        setCities([]);
        return;
      }

      setIsSearching(true);
      try {
        const results = await weatherApi.searchCities(query);
        setCities(results);
        setShowSuggestions(true);
      } catch (error) {
        console.error('Search failed:', error);
        setCities([]);
      } finally {
        setIsSearching(false);
      }
    };

    const debounce = setTimeout(searchCities, 300);
    return () => clearTimeout(debounce);
  }, [query]);

  const handleCitySelect = (city: CitySearchResult) => {
    const cityName = `${city.name}${city.state ? `, ${city.state}` : ''}, ${city.country}`;
    onCitySelect(city.lat, city.lon, cityName);
    setQuery('');
    setShowSuggestions(false);
    setCities([]);
  };

  return (
    <div className="relative" ref={searchRef}>
      <div className="flex space-x-2">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {isSearching ? (
              <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
            ) : (
              <Search className="h-4 w-4 text-blue-600" />
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => cities.length > 0 && setShowSuggestions(true)}
            placeholder="Search for a city..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white shadow-md border border-gray-200 
                     text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 
                     focus:border-transparent transition-all duration-200"
          />
        </div>
        <button
          onClick={onCurrentLocation}
          disabled={isLoading}
          className="px-4 py-3 rounded-xl bg-white shadow-md border border-gray-200 
                   text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 
                   disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200
                   flex items-center space-x-2"
        >
          <MapPin className="h-4 w-4" />
          <span className="hidden sm:inline">Current Location</span>
        </button>
      </div>

      {showSuggestions && cities.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white shadow-xl rounded-xl 
                      border border-gray-200 overflow-hidden z-50">
          {cities.map((city, index) => (
            <button
              key={index}
              onClick={() => handleCitySelect(city)}
              className="w-full px-4 py-3 text-left text-gray-800 hover:bg-blue-50 
                       transition-colors duration-150 border-b border-gray-200 last:border-b-0
                       flex items-center space-x-3"
            >
              <MapPin className="h-4 w-4 text-blue-600 flex-shrink-0" />
              <div>
                <div className="font-medium">
                  {city.name}{city.state && `, ${city.state}`}
                </div>
                <div className="text-sm text-gray-600">{city.country}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherSearch;