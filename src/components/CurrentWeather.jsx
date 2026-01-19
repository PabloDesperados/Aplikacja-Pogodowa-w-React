import React from 'react';

function codeToIcon(code) {
  if (code === null || code === undefined) return '❓';
  const c = Number(code);
  if (c === 0) return '☀️';
  if (c === 1 || c === 2 || c === 3) return '⛅';
  if (c >= 45 && c <= 99) return '🌫️';
  if (c >= 51 && c <= 67) return '🌦️';
  if (c >= 80 && c <= 82) return '🌧️';
  if (c >= 85 && c <= 86) return '❄️';
  return '🌤️';
}

export default function CurrentWeather({ current, location, locationName }) {

  return (
    <section className="current">
      <div className="current-left">
        <h2>Teraz</h2>
        {/* pokazanie nazwy wprowadzonej lokalizacji */}
        {locationName ? (
          <div className="meta">{locationName}</div>
        ) : (
          location && <div className="meta">{location.latitude?.toFixed(2)}, {location.longitude?.toFixed(2)}</div>
        )}
        <button
          className="full-forecast-btn"
          onClick={() => {
            const el = document.getElementById('forecast');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        >
          Zobacz pełną prognozę pogody
        </button>
        <div className="temp">{current.temperature ?? '-'} °C</div>
        <div className="meta">Wiatr: {current.windspeed ?? '-'} km/h, kier. {current.winddirection ?? '-'}°</div>
        <div className="meta">Wilgotność: {current.humidity ?? '-'} %</div>
      </div>
      <div className="current-right">
        <div className="icon">{codeToIcon(current.weathercode)}</div>
        <div style={{ fontSize: 12, color: '#666' }}>
          {location.latitude?.toFixed(2)}, {location.longitude?.toFixed(2)}
        </div>
      </div>
    </section>
  );
}
