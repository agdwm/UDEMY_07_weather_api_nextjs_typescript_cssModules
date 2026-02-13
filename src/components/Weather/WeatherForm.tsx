import { useState } from "react";
import Button from "../ui/Button";
import Input from "../ui/Input";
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
        <Input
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
          error={error ? true : false}
          autoComplete="off"
          required
        />
        <span id="city-hint" className={styles["WeatherForm-hint"]}>
          Escriba el nombre de una ciudad válida
        </span>
      </div>
      <Button
        type="submit"
        disabled={isPending}
        aria-busy={isPending}
        aria-label={isPending ? "Buscando clima..." : "Buscar clima"}
      >
        {isPending ? "⏳ Buscando..." : "🔍 Buscar"}
      </Button>
    </form>
  );
};

export default WeatherForm;
