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

export default function DayCard({ day }) {
  const date = new Date(day.date);
  const label = date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  return (
    <article className="day-card">
      <div className="day-left">
        <div className="date">{label}</div>
        <div className="temps">{day.temp_min}° / {day.temp_max}°</div>
      </div>
      <div className="day-right">
        <div className="icon">{codeToIcon(day.weathercode)}</div>
        <div className="meta">Wiatr: {day.windspeed_max ?? '-'} km/h</div>
        <div className="meta">Kierunek: {day.winddirection_dominant != null ? `${day.winddirection_dominant}° (${degToCompass(day.winddirection_dominant)})` : '-'}</div>
      </div>
    </article>
  );
}

function degToCompass(num) {
  if (num == null) return '';
  const val = Math.floor((num / 22.5) + 0.5);
  const arr = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  return arr[(val % 16)];
}
