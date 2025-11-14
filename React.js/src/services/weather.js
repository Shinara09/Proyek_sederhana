import axios from "axios";

const OWM_WEATHER = "https://api.openweathermap.org/data/2.5/weather";
const OWM_GEOCODE = "https://api.openweathermap.org/geo/1.0/direct";
const KEY = import.meta.env.VITE_OWM_KEY;

export async function fetchWeatherByCoords(lat, lon) {
  const url = `${OWM_WEATHER}?lat=${lat}&lon=${lon}&appid=${KEY}&units=metric&lang=id`;
  const { data } = await axios.get(url);
  return normalizeWeather(data);
}

export async function fetchWeatherByCity(city) {
  const url = `${OWM_WEATHER}?q=${encodeURIComponent(city)}&appid=${KEY}&units=metric&lang=id`;
  const { data } = await axios.get(url);
  return normalizeWeather(data);
}

export async function geocode(query, limit = 5) {
  if (!query?.trim()) return [];
  const url = `${OWM_GEOCODE}?q=${encodeURIComponent(query)}&limit=${limit}&appid=${KEY}`;
  const { data } = await axios.get(url);
  return data; // hasil: [{name,state,country,lat,lon}, ...]
}

function normalizeWeather(data) {
  return {
    name: data.name,
    coord: data.coord,
    temp: Math.round(data.main.temp),
    desc: data.weather?.[0]?.description ?? "-",
    icon: data.weather?.[0]?.icon ?? "01d",
    humidity: data.main.humidity,
    wind: data.wind.speed,
  };
}
