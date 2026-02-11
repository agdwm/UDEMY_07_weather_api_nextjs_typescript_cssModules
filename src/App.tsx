import { useRef } from "react";
import "./App.scss";
import WeatherComponent from "./components/weather/WeatherComponent";
import Alert from "./components/ui/Alert";
import EmptyState from "./components/ui/EmptyState";
import Header from "./components/ui/Header";
import WeatherForm from "./components/weather/WeatherForm";
import { useWeatherAPI } from "@/hooks/use-weather-api";

const HomePage = () => {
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
    <div className="App-container">
      {/* Header con heading principal */}
      <Header
        title="🌡️ Búsqueda de Clima"
        description="Ingresa una ciudad para obtener información del clima en tiempo real"
      />

      {/* Formulario de búsqueda */}
      <WeatherForm
        onSearch={handleSearch}
        isPending={isPending}
        error={error}
      />

      {/* Contenedor de mensajes */}
      <Alert
        error={error}
        isPending={isPending}
        onDismissError={handleDismissError}
      />

      {/* Contenido principal del clima */}
      {weather && (
        <main
          id="main-content"
          className="Main"
          ref={mainRef}
          role="main"
          aria-label="Información del clima"
        >
          <WeatherComponent {...weather} />
        </main>
      )}

      {/* Mensaje sin resultados */}
      {!weather && !isPending && (
        <EmptyState message="Busca una ciudad para ver el clima" />
      )}
    </div>
  );
};
export default HomePage;
