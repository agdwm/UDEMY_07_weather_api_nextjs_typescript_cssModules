import { useRef } from "react";
import "./App.scss";
import WeatherComponent from "./components/Weather/WeatherComponent";
import ErrorMessage from "./components/ErrorMessage";
import WeatherForm from "./components/Weather/WeatherForm";
import { useWeatherAPI } from "@/hooks/use-weather-api";

const HomePage = () => {
  const errorRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  // ✅ Llamar el hook al nivel superior del componente
  const { weather, error, isPending, fetchWeather, clearError } =
    useWeatherAPI();

  const handleSearch = (city: string) => {
    // ✅ Usar la función del hook aquí
    fetchWeather(city);
  };

  const handleDismissError = () => {
    clearError();
    // Retornar foco al input después de descartar error
    document.getElementById("city-input")?.focus();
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
      <WeatherForm
        onSearch={handleSearch}
        isPending={isPending}
        error={error}
      />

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
