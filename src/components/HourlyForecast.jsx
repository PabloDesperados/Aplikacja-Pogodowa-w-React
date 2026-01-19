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

function hourLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export default function HourlyForecast({ hours = [] }) {
  if (!hours || hours.length === 0) return null;
  return (
    <section className="hourly">
      <div className="hourly-inner">
        {hours.map((h) => (
          <div className="hour-card" key={h.time}>
            <div className="hour-time">{hourLabel(h.time)}</div>
            <div className="hour-icon">{codeToIcon(h.weathercode)}</div>
            <div className="hour-temp">{h.temperature != null ? `${Math.round(h.temperature)}°` : '-'}</div>
            <div className="hour-wind">{h.windspeed != null ? `${Math.round(h.windspeed)} km/h` : '-'}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
