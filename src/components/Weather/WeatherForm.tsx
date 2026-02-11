import { useState } from "react";
import styles from "./WeatherForm.module.scss";

interface WeatherFormProps {
  onSearch: (city: string) => void;
  isPending: boolean;
  error: string | null;
}

const WeatherForm = ({ onSearch, isPending, error }: WeatherFormProps) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
      setCity("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isPending) {
      handleSubmit(e);
    }
  };

  return (
    <form
      className={styles["WeatherForm"]}
      onSubmit={handleSubmit}
      aria-label="Formulario de búsqueda de clima"
    >
      <div className={styles["WeatherForm-group"]}>
        <label htmlFor="city-input" className={styles["WeatherForm-label"]}>
          Ciudad:
        </label>
        <input
          id="city-input"
          type="text"
          value={city}
          placeholder="Ej: Madrid, Barcelona, Nueva York..."
          onChange={(e) => {
            setCity(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          name="city"
          disabled={isPending}
          aria-label="Ingrese el nombre de la ciudad"
          aria-describedby="city-hint"
          aria-invalid={error ? "true" : "false"}
          autoComplete="off"
          required
          className={styles["WeatherForm-input"]}
        />
        <span id="city-hint" className={styles["WeatherForm-hint"]}>
          Escriba el nombre de una ciudad válida
        </span>
      </div>
      <button
        type="submit"
        disabled={isPending}
        aria-busy={isPending}
        aria-label={isPending ? "Buscando clima..." : "Buscar clima"}
        className={styles["WeatherForm-button"]}
      >
        {isPending ? "⏳ Buscando..." : "🔍 Buscar"}
      </button>
    </form>
  );
};

export default WeatherForm;
