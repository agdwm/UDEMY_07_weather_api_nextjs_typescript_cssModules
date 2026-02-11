import type { Weather } from "../../type/weather-interface";
import Card from "../ui/Card";
import Subtitle from "../ui/Subtitle";
import styles from "./Weather.module.scss";

const WeatherComponent = (weather: Weather) => {
  const classNames = `${styles["Weather-container"]}`;

  return (
    <div className={classNames}>
      <Subtitle>
        {weather.location.name}, {weather.location.region}
      </Subtitle>
      <div className={styles["Weather-result"]}>
        {/* ICONO */}
        <Card className={styles["Weather-card"]}>
          <img
            className={styles["Weather-icon"]}
            src={weather.current.condition.icon}
            alt={weather.current.condition.text}
          />
          <h4> {weather.current.condition.text}</h4>
        </Card>
        {/* TEMPERATURA */}
        <Card className={styles["Weather-card"]}>
          <h3 className={styles["Weather-temperature"]}>
            {weather.current.temp_c}°C
          </h3>
          <p>Sensación térmica: {weather.current.feelslike_c}°C</p>
        </Card>
        {/* VIENTO */}
        <Card className={styles["Weather-card"]}>
          <h4>Viento</h4>
          <p>{weather.current.wind_kph} km/h</p>
          <p>{weather.current.wind_dir}</p>
        </Card>
        {/* HUMEDAD */}
        <Card className={styles["Weather-card"]}>
          <h4>Humedad</h4>
          <p>{weather.current.humidity}%</p>
        </Card>
        {/* PRESIÓN */}
        <Card className={styles["Weather-card"]}>
          <h4>Presión</h4>
          <p>{weather.current.pressure_mb} mb</p>
        </Card>
        {/* VISIBILIDAD */}
        <Card className={styles["Weather-card"]}>
          <h4>Visibilidad</h4>
          <p>{weather.current.vis_km} km</p>
        </Card>
      </div>
    </div>
  );
};

export default WeatherComponent;
