import type { Weather } from "../type/weather-interface";
import Card from "./Card";
import Subtitle from "./Subtitle";

const WeatherComponent = (weather: Weather) => {
  return (
    <div className="weather-container">
      <Subtitle>
        {weather.location.name}, {weather.location.region}
      </Subtitle>
      {/* ICONO */}
      <Card>
        <img
          src={weather.current.condition.icon}
          alt={weather.current.condition.text}
        />
        <p> {weather.current.condition.text}</p>
      </Card>
      {/* TEMPERATURA */}
      <Card>
        <h3>{weather.current.temp_c}°C</h3>
        <p>Sensación térmica: {weather.current.feelslike_c}°C</p>
      </Card>
      {/* VIENTO */}
      <Card>
        <h3>Viento</h3>
        <p>{weather.current.wind_kph} km/h</p>
        <p>{weather.current.wind_dir}</p>
      </Card>
      {/* HUMEDAD */}
      <Card>
        <h3>Humedad</h3>
        <p>{weather.current.humidity}%</p>
      </Card>
      {/* PRESIÓN */}
      <Card>
        <h3>Presión</h3>
        <p>{weather.current.pressure_mb} mb</p>
      </Card>
      {/* VISIBILIDAD */}
      <Card>
        <h3>Visibilidad</h3>
        <p>{weather.current.vis_km} km</p>
      </Card>
    </div>
  );
};

export default WeatherComponent;
