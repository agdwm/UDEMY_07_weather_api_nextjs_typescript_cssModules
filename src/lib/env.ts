/**
 * Environment Variables Validator
 * ================================
 * Valida que las variables de entorno requeridas estén configuradas
 * Lanza un error descriptivo si faltan variables críticas
 */

interface EnvVariables {
  apiKey: string;
  env: string;
}

/**
 * Validar y obtener las variables de entorno
 * @throws Error si falta VITE_API_KEY
 */
export const validateEnv = (): EnvVariables => {
  const apiKey = import.meta.env.VITE_API_KEY;
  const env = import.meta.env.MODE || "development";

  // Validar API Key
  if (!apiKey) {
    const errorMsg = `
    ❌ VITE_API_KEY no está configurado
    
    Por favor sigue estos pasos:
    
    1. Crea un archivo .env en la raíz del proyecto
    2. Copia el contenido de .env.example
    3. Obtén tu API Key en: https://www.weatherapi.com/
    4. Reemplaza "tu_api_key_aqui" con tu clave real
    5. Reinicia el servidor (pnpm run dev)
    
    Ejemplo .env:
    VITE_API_KEY=abc123def456...
    `;
    throw new Error(errorMsg);
  }

  // Validar formato de API Key (debe tener mínimo 10 caracteres)
  if (apiKey.length < 10) {
    throw new Error(
      "❌ VITE_API_KEY parece inválida (muy corta). Por favor verifica tu API Key.",
    );
  }

  return { apiKey, env };
};

// Exportar variables validadas
export const env = (() => {
  try {
    return validateEnv();
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    }
    // En desarrollo, permitir continuar con advertencia
    if (import.meta.env.DEV) {
      console.warn(
        "⚠️ Continuando en desarrollo sin API Key. La app no funcionará correctamente.",
      );
      return {
        apiKey: "",
        env: "development",
      };
    }
    // En producción, fallar
    throw error;
  }
})();
