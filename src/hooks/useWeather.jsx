// mały helper który fetchuje aktualności pogodowe + 7-dniową prognozę z Open-Meteo
export async function fetchWeatherFor(lat, lon) {
  const base = 'https://api.open-meteo.com/v1/forecast';
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    timezone: 'auto',
    current_weather: 'true',
    hourly: 'temperature_2m,windspeed_10m,winddirection_10m,relativehumidity_2m,weathercode',
    daily:
      'temperature_2m_max,temperature_2m_min,windspeed_10m_max,winddirection_10m_dominant,weathercode',
    forecast_days: '7'
  });

  const url = `${base}?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Błąd pobierania danych pogodowych');
  const json = await res.json();

  // struktura
  const location = {
    latitude: json.latitude,
    longitude: json.longitude,
    timezone: json.timezone
  };

  // aktualna tepmeratura i wiatr
  const current = {
    temperature: json.current_weather?.temperature ?? null,
    windspeed: json.current_weather?.windspeed ?? null,
    winddirection: json.current_weather?.winddirection ?? null,
    weathercode: json.current_weather?.weathercode ?? null,
    time: json.current_weather?.time ?? null,
    humidity: null
  };

  // znajdywanie z tablic godzinowych wilgotności
  if (json.hourly && json.hourly.time && json.hourly.relativehumidity_2m) {
    const idx = json.hourly.time.indexOf(current.time);
    if (idx >= 0) current.humidity = json.hourly.relativehumidity_2m[idx];
  }
  
  // prognoza na najbliższe 12 godzin
  let nextHours = [];
  if (json.hourly && Array.isArray(json.hourly.time)) {
    let idx = json.hourly.time.indexOf(current.time);
    if (idx === -1) {
      const nowTs = Date.parse(current.time);
      idx = json.hourly.time.findIndex((t) => Date.parse(t) >= nowTs);
      if (idx === -1) idx = 0;
    }
    const count = 12; // następne 12 godzin
    for (let i = idx; i < Math.min(idx + count, json.hourly.time.length); i++) {
      nextHours.push({
        time: json.hourly.time[i],
        temperature: json.hourly.temperature_2m ? json.hourly.temperature_2m[i] : null,
        windspeed: json.hourly.windspeed_10m ? json.hourly.windspeed_10m[i] : null,
        winddirection: json.hourly.winddirection_10m ? json.hourly.winddirection_10m[i] : null,
        humidity: json.hourly.relativehumidity_2m ? json.hourly.relativehumidity_2m[i] : null,
        weathercode: json.hourly.weathercode ? json.hourly.weathercode[i] : null
      });
    }
  }

  // prognoza pogody
  const daily = (json.daily?.time || []).map((date, i) => ({
    date,
    temp_max: json.daily.temperature_2m_max[i],
    temp_min: json.daily.temperature_2m_min[i],
    windspeed_max: json.daily.windspeed_10m_max[i],
    winddirection_dominant: json.daily.winddirection_10m_dominant
      ? json.daily.winddirection_10m_dominant[i]
      : null,
      weathercode: json.daily.weathercode ? json.daily.weathercode[i] : null
  }));

  return { location, current, daily, nextHours };
}
