import { useState, useRef } from "react";
import "./App.scss";
import WeatherComponent from "./components/Weather/WeatherComponent";
import ErrorMessage from "./components/ErrorMessage";
import { useWeatherAPI } from "@/hooks/use-weather-api";

const HomePage = () => {
  const [city, setCity] = useState("");
  const errorRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  // ✅ Llamar el hook al nivel superior del componente
  const { weather, error, isPending, fetchWeather, clearError } =
    useWeatherAPI();

  const resetCity = () => {
    setCity("");
  };

  const handleSearch = () => {
    // ✅ Usar la función del hook aquí
    fetchWeather(city);
    resetCity();
  };

  const handleDismissError = () => {
    clearError();
    // Retornar foco al input después de descartar error
    document.getElementById("city-input")?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isPending) {
      handleSearch();
    }
  };

  return (
    <div className="container">
      {/* Header con heading principal */}
      <header className="app-header" role="banner">
        <h1 className="app-header__title">🌡️ Búsqueda de Clima</h1>
        <p className="app-header__description">
          Ingresa una ciudad para obtener información del clima en tiempo real
        </p>
      </header>

      {/* Formulario de búsqueda */}
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
        aria-label="Formulario de búsqueda de clima"
      >
        <div className="form__group">
          <label htmlFor="city-input" className="form__label">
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
          />
          <span id="city-hint" className="form__hint">
            Escriba el nombre de una ciudad válida
          </span>
        </div>
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          aria-label={isPending ? "Buscando clima..." : "Buscar clima"}
          className="form__button"
        >
          {isPending ? "⏳ Buscando..." : "🔍 Buscar"}
        </button>
      </form>

      {/* Contenedor de mensajes */}
      <div
        ref={errorRef}
        className="messages"
        role="region"
        aria-live="polite"
        aria-atomic="true"
      >
        {error && (
          <ErrorMessage message={error} onDismiss={handleDismissError} />
        )}

        {isPending && (
          <div className="loading-message" role="status" aria-live="polite">
            ⏳ Cargando clima...
          </div>
        )}
      </div>

      {/* Contenido principal del clima */}
      {weather && (
        <main
          id="main-content"
          className="main"
          ref={mainRef}
          role="main"
          aria-label="Información del clima"
        >
          <WeatherComponent {...weather} />
        </main>
      )}

      {/* Mensaje sin resultados */}
      {!weather && !isPending && (
        <section className="empty-state" role="status">
          <p aria-live="polite">Busca una ciudad para ver el clima</p>
        </section>
      )}
    </div>
  );
};
export default HomePage;
