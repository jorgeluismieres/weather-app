import { iconsMap } from "../utils/iconsMap";

const WeatherCard = ({ weather, units, onToggleUnits }) => {
  const city = weather?.name;
  const country = weather?.sys?.country;
  const description = weather?.weather?.[0]?.description;
  const iconCode = weather?.weather?.[0]?.icon;
  const wind = weather?.wind?.speed;
  const clouds = weather?.clouds?.all;
  const temp = weather?.main?.temp;
  const pressure = weather?.main?.pressure;

  const svgPath = iconsMap[iconCode];
  const unitSymbol = units === "metric" ? "°C" : "°F";
  const windUnit = units === "metric" ? "m/s" : "mph";

  return (
    <section className="card" aria-live="polite">
      <div className="card-header">
        <div className="icon" aria-hidden="true">
          {svgPath ? (
            <svg viewBox="0 0 40 40" width="64" height="64" role="img">
              <path d={svgPath} />
            </svg>
          ) : (
            <div className="icon-fallback">☁︎</div>
          )}
        </div>

        <div>
          <h2 className="location">
            {city} <span className="country">{country}</span>
          </h2>
          <p className="description">{description}</p>
        </div>
        {onToggleUnits && (
          <button
            className="toggle-btn"
            onClick={onToggleUnits}
            aria-label="Cambiar unidad"
          >
            {units === "metric" ? "Cambiar a °F" : "Cambiar a °C"}
          </button>
        )}
      </div>

      <div className="grid">
        <div className="stat">
          <span className="label">Temperatura</span>
          <span className="value">
            {Math.round(temp)}
            {unitSymbol}
          </span>
        </div>
        <div className="stat">
          <span className="label">Viento</span>
          <span className="value">
            {wind} {windUnit}
          </span>
        </div>
        <div className="stat">
          <span className="label">Nubes</span>
          <span className="value">{clouds}%</span>
        </div>
        <div className="stat">
          <span className="label">Presión</span>
          <span className="value">{pressure} hPa</span>
        </div>
      </div>
    </section>
  );
};
export default WeatherCard;
