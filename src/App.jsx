import React, { useEffect, useState } from 'react';
import { fetchWeatherFor } from './hooks/useWeather.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';
import DayCard from './components/DayCard.jsx';

export default function App() {
  const [query, setQuery] = useState('Warsaw, Poland');
  const [latlon, setLatlon] = useState({ lat: 52.2297, lon: 21.0122 });
  const [locationName, setLocationName] = useState('Warsaw, Poland');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadWeather(latlon.lat, latlon.lon);
  }, []);

  async function search() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}`
      );
      const list = await res.json();
      if (!list || list.length === 0) throw new Error('Nie znaleziono lokalizacji');
  const first = list[0];
  const lat = parseFloat(first.lat);
  const lon = parseFloat(first.lon);
  setLatlon({ lat, lon });
  setLocationName(first.display_name || query);
  await loadWeather(lat, lon);
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function loadWeather(lat, lon) {
    setError(null);
    setLoading(true);
    try {
      const w = await fetchWeatherFor(lat, lon);
      setData(w);
      try {
        const code = w.current?.weathercode;
        const bg = weatherCodeToBg(code);
        document.body.style.background = bg;
      } catch (e) {
        // ignore
      }
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }

  function weatherCodeToBg(code) {
    if (code === 0) return 'linear-gradient(180deg,#ffe29f,#ffd59a)'; // sunny
    if (code === 1 || code === 2 || code === 3) return 'linear-gradient(180deg,#dbeafe,#e6f0ff)'; // partly cloudy
    if (code >= 80 && code <= 82) return 'linear-gradient(180deg,#cfe9ff,#b8d7ff)'; // rain
    if (code >= 85 && code <= 86) return 'linear-gradient(180deg,#e6f7ff,#dff6ff)'; // snow
    return 'linear-gradient(180deg,#f7f7f9,#ffffff)';
  }

  return (
    <div className="weather-app">
      <header className="top">
        <h1>Prognoza pogody</h1>
        <div className="search">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Miasto, kraj (np. Warsaw, Poland)"
          />
          <button onClick={search}>Szukaj</button>
        </div>
      </header>

      {loading && <p className="loading">Ładowanie...</p>}
      {error && <p className="error">{error}</p>}

      {data && (
      <main className="content">
        <CurrentWeather current={data.current} location={data.location} locationName={locationName} />
        {/*godzinowa prognoza pogody*/}
        <HourlyForecast hours={data.nextHours} />
        <section id="forecast" className="forecast">
            <h2>Prognoza na 7 dni</h2>
            <div className="days">
              {data.daily.map((d) => (
                <DayCard key={d.date} day={d} />
              ))}
            </div>
          </section>
        </main>
      )}

      <footer style={{ marginTop: 20, fontSize: 12, color: '#666' }}>
        Dane: Open-Meteo, Geokodowanie: Nominatim OpenStreetMap
      </footer>
    </div>
  );
}
