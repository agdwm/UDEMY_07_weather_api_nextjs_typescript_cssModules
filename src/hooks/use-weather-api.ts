import { useState, useTransition } from "react";
import type { Weather } from "@/type/weather-interface";
import { env } from "@/lib/env";

export const useWeatherAPI = () => {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const fetchWeather = async (city: string) => {
    // Validar que la API key está configurada
    if (!env.apiKey) {
      setError(
        "❌ API Key no configurada. Por favor, verifica tu archivo .env",
      );
      return;
    }

    if (!city.trim()) {
      setError("La ciudad no puede estar vacía");
      return;
    }

    startTransition(async () => {
      try {
        setError(null);
        const response = await fetch(
          `http://api.weatherapi.com/v1/current.json?key=${env.apiKey}&q=${city}&aqi=no`,
        );

        if (!response.ok) {
          if (response.status === 400) {
            throw new Error("Ciudad no encontrada");
          }
          if (response.status === 403) {
            throw new Error(
              "API Key inválida. Por favor, verifica tu configuración.",
            );
          }
          throw new Error(`Error de la API: ${response.statusText}`);
        }

        const data = (await response.json()) as Weather;
        setWeather(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Error desconocido";
        setError(message);
      }
    });
  };

  const clearError = () => {
    setError(null);
  };

  const clearWeather = () => {
    setWeather(null);
  };

  return {
    weather,
    error,
    isPending,
    fetchWeather,
    clearError,
    clearWeather,
  };
};
