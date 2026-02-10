import { useState, useTransition } from "react";
import "./App.scss";
import type { Weather } from "./type/weather-interface";
import WeatherComponent from "./components/Weather/WeatherComponent";
// import Card from "./components/Card";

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
    }
  };

  const handleSearch = () => {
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
        <main className="main">
          <WeatherComponent {...weather} />
        </main>
      )}
    </div>
  );
};
export default HomePage;
