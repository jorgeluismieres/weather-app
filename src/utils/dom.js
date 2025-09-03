const applyWeatherBackground = (weather) => {
  if (!weather || !weather.weather || !weather.weather[0]) return;

  const main = weather.weather[0].main.toLowerCase();
  document.body.className = "";

  if (main.includes("cloud")) {
    document.body.classList.add("bg-clouds");
  } else if (main.includes("rain")) {
    document.body.classList.add("bg-rain");
  } else if (main.includes("thunder")) {
    document.body.classList.add("bg-thunder");
  } else if (main.includes("snow")) {
    document.body.classList.add("bg-snow");
  } else if (main.includes("mist") || main.includes("fog")) {
    document.body.classList.add("bg-mist");
  } else {
    document.body.classList.add("bg-clear");
  }
};
export { applyWeatherBackground };
