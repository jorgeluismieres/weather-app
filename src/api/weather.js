const API_BASE = "https://api.openweathermap.org/data/2.5/weather";

export async function getWeatherByLatLon(lat, lon, units = "metric", signal) {
  const key = "52e00fe23fc25317aa53a2977a65a916";

  const url = `${API_BASE}?lat=${lat}&lon=${lon}&appid=${key}&units=${units}&lang=es`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} - ${text}`);
  }
  return res.json();
}

export async function getWeatherByCity(q, units = "metric", signal) {
  const key = "52e00fe23fc25317aa53a2977a65a916";

  const url = `${API_BASE}?q=${encodeURIComponent(
    q
  )}&appid=${key}&units=${units}&lang=es`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} - ${text}`);
  }
  return res.json();
}
