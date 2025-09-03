import { useEffect, useMemo, useRef, useState } from "react";
import { getWeatherByLatLon, getWeatherByCity } from "./api/weather";
import WeatherCard from "./components/WeatherCard";
import SearchBar from "./components/SearchBar";
import { applyWeatherBackground } from "./utils/dom";
import "./App.css";

const UNITS = {
  METRIC: "metric", // °C
  IMPERIAL: "imperial", // °F
};

export default function App() {
  const [coords, setCoords] = useState(null);
  const [weather, setWeather] = useState(null);
  const [units, setUnits] = useState(UNITS.METRIC);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastQuery, setLastQuery] = useState(null);
  const abortRef = useRef(null);

  useEffect(() => {
    locateMe();
  }, []);

  function abortPrev() {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    return controller;
  }

  function locateMe() {
    if (!("geolocation" in navigator)) {
      setError("Tu navegador no soporta Geolocalización.");
      setLoading(false);
      return;
    }
    setError(null);
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ lat: latitude, lon: longitude });
        setLastQuery({
          type: "coords",
          value: { lat: latitude, lon: longitude },
        });
      },
      (err) => {
        console.error(err);
        setError(
          "No pudimos obtener tu ubicación. Permití el acceso o verificá la configuración del navegador."
        );
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  useEffect(() => {
    if (!coords) return;
    const controller = abortPrev();
    getWeatherByLatLon(coords.lat, coords.lon, units, controller.signal)
      .then((data) => {
        setWeather(data);
        applyWeatherBackground(data);
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          console.error(e);
          setError(
            "Ocurrió un error al obtener el clima. Reintentá más tarde."
          );
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [coords]);

  const handleSearch = (q) => {
    setLoading(true);
    setError(null);
    const controller = abortPrev();
    getWeatherByCity(q, units, controller.signal)
      .then((data) => {
        setWeather(data);
        applyWeatherBackground(data);
        setLastQuery({ type: "city", value: q });
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          console.error(e);
          setError(
            "No pudimos encontrar esa ubicación. Probá con otra ciudad."
          );
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!lastQuery) return;
    const controller = abortPrev();
    setLoading(true);
    setError(null);

    const p =
      lastQuery.type === "city"
        ? getWeatherByCity(lastQuery.value, units, controller.signal)
        : getWeatherByLatLon(
            lastQuery.value.lat,
            lastQuery.value.lon,
            units,
            controller.signal
          );

    p.then((data) => {
      setWeather(data);
      applyWeatherBackground(data);
    })
      .catch((e) => {
        if (e.name !== "AbortError") {
          console.error(e);
          setError("Ocurrió un error al actualizar los datos.");
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [units]);

  const toggleUnits = () => {
    setUnits((prev) => (prev === UNITS.METRIC ? UNITS.IMPERIAL : UNITS.METRIC));
  };

  const isReady = useMemo(
    () => !loading && !error && !!weather,
    [loading, error, weather]
  );

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Clima Ahora</h1>
        <p className="subtitle">Consulta el clima actual de cualquier ciudad</p>
      </header>

      <SearchBar onSearch={handleSearch} onLocate={locateMe} />
      
      {loading && (
        <div className="loader-wrap" role="status" aria-live="polite">
          <div className="spinner" />
          <p>Cargando clima…</p>
        </div>
      )}

      {error && (
        <div className="error" role="alert">
          <p>{error}</p>
          <button className="retry-btn" onClick={locateMe}>
            Reintentar
          </button>
        </div>
      )}

      {isReady && <WeatherCard weather={weather} units={units} onToggleUnits={toggleUnits} />}

      <footer className="footer">
        <small>
          Datos por{" "}
          <a
            href="https://openweathermap.org/current"
            target="_blank"
            rel="noreferrer"
          >
            OpenWeather
          </a>
        </small>
      </footer>
    </div>
  );
}
