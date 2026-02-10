import { useState, useTransition } from "react";
import "./App.css";
import type { Weather } from "./type/weather-interface";

const HomePage = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<Weather | null>(null);
  const [isPending, startTransition] = useTransition();
  const API_KEY = import.meta.env.VITE_API_KEY;

  const [error, setError] = useState<string | null>(null);

  const fetchAPI = async () => {
    try {
      setError(null); // Limpiar errores previos
      const response = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`,
      );
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      setError(message);
      console.error("Error fetching weather data:", err);
    }
  };

  const handleSearch = () => {
    console.log(city);
    startTransition(() => {
      fetchAPI();
    });
  };

  return (
    <div className="container">
      <div className="form">
        <input
          type="text"
          value={city}
          placeholder="Ingrese una ciudad para obtener el clima actual."
          onChange={(e) => {
            setCity(e.target.value);
          }}
          name="city"
          id="city"
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button onClick={handleSearch}>Buscar ciudad</button>
      </div>

      {isPending && <p>Cargando...</p>}
      {weather && (
        <main className="result">
          <div>
            <h2>
              {weather.location.name}, {weather.location.region}
            </h2>
            <p>Temperatura: {weather.current.temp_c}°C</p>
            <p>Tiempo: {weather.current.condition.text}</p>
            <img src={weather.current.condition.icon} alt="Weather Icon" />
            <p>Humedad: {weather.current.humidity}%</p>
            <p>Viento: {weather.current.wind_kph} km/h</p>
            <p>Sensación térmica: {weather.current.feelslike_c}°C</p>
          </div>
        </main>
      )}
    </div>
  );
};
export default HomePage;
