import type { Weather } from "../../type/weather-interface";
import Card from "../ui/Card";
import Subtitle from "../ui/Subtitle";
import styles from "./Weather.module.scss";

const WeatherComponent = (weather: Weather) => {
  const classNames = `${styles["weather-container"]}`;

  return (
    <div className={classNames}>
      <Subtitle>
        {weather.location.name}, {weather.location.region}
      </Subtitle>
      <div className={styles["weather-result"]}>
        {/* ICONO */}
        <Card className={styles["weather-card"]}>
          <img
            className={styles["weather-icon"]}
            src={weather.current.condition.icon}
            alt={weather.current.condition.text}
          />
          <h4> {weather.current.condition.text}</h4>
        </Card>
        {/* TEMPERATURA */}
        <Card className={styles["weather-card"]}>
          <h3 className={styles["weather-temperature"]}>
            {weather.current.temp_c}°C
          </h3>
          <p>Sensación térmica: {weather.current.feelslike_c}°C</p>
        </Card>
        {/* VIENTO */}
        <Card className={styles["weather-card"]}>
          <h4>Viento</h4>
          <p>{weather.current.wind_kph} km/h</p>
          <p>{weather.current.wind_dir}</p>
        </Card>
        {/* HUMEDAD */}
        <Card className={styles["weather-card"]}>
          <h4>Humedad</h4>
          <p>{weather.current.humidity}%</p>
        </Card>
        {/* PRESIÓN */}
        <Card className={styles["weather-card"]}>
          <h4>Presión</h4>
          <p>{weather.current.pressure_mb} mb</p>
        </Card>
        {/* VISIBILIDAD */}
        <Card className={styles["weather-card"]}>
          <h4>Visibilidad</h4>
          <p>{weather.current.vis_km} km</p>
        </Card>
      </div>
    </div>
  );
};

export default WeatherComponent;
