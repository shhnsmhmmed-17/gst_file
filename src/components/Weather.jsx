import React, { useState } from 'react';
import './Weather.css';

const Weather = () => {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getWeatherCodeDescription = (code) => {
        // WMO Weather interpretation codes (WW)
        if (code === 0) return { label: 'Clear Sky', icon: '☀️' };
        if (code === 1 || code === 2 || code === 3) return { label: 'Partly Cloudy', icon: '⛅' };
        if (code >= 45 && code <= 48) return { label: 'Foggy', icon: '🌫️' };
        if (code >= 51 && code <= 67) return { label: 'Drizzle/Rain', icon: '🌧️' };
        if (code >= 71 && code <= 77) return { label: 'Snow', icon: '❄️' };
        if (code >= 80 && code <= 82) return { label: 'Rain Showers', icon: '🌦️' };
        if (code >= 95 && code <= 99) return { label: 'Thunderstorm', icon: '⛈️' };
        return { label: 'Unknown', icon: '🌡️' };
    };

    const fetchWeather = async () => {
        if (!city) return;
        setLoading(true);
        setError(null);
        setWeather(null);

        try {
            // 1. Geocoding
            const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
            const geoRes = await fetch(geoUrl);
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error('City not found');
            }

            const { latitude, longitude, name, country } = geoData.results[0];

            // 2. Weather
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
            const weatherRes = await fetch(weatherUrl);
            const weatherData = await weatherRes.json();

            const { current_weather } = weatherData;
            const condition = getWeatherCodeDescription(current_weather.weathercode);

            setWeather({
                city: name,
                country: country,
                temperature: current_weather.temperature,
                windspeed: current_weather.windspeed,
                condition: condition.label,
                icon: condition.icon,
            });

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            fetchWeather();
        }
    };

    return (
        <div className="weather-card">
            <div className="search-box">
                <input
                    type="text"
                    placeholder="Enter city name..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={handleKeyPress}
                    disabled={loading}
                />
                <button onClick={fetchWeather} disabled={loading}>
                    {loading ? '...' : '🔍'}
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}

            {weather && !loading && (
                <div className="weather-info">
                    <div className="location">
                        {weather.city}, {weather.country}
                    </div>

                    <div className="main-display">
                        <div className="weather-icon">{weather.icon}</div>
                        <div className="temperature">{Math.round(weather.temperature)}°C</div>
                    </div>

                    <div className="condition">{weather.condition}</div>

                    <div className="details">
                        <div className="detail-item">
                            <span>Wind</span>
                            <span>{weather.windspeed} km/h</span>
                        </div>
                    </div>
                </div>
            )}

            {!weather && !loading && !error && (
                <div className="empty-state">
                    🌤️ Search for a city
                </div>
            )}
        </div>
    );
};

export default Weather;
