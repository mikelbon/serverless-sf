import { parseStepFunctionError } from '../utils/parseStepFunctionError';

interface ErrorPayload {
  error: {
    Cause: string;
  };
}

export const handler = async (event: ErrorPayload) => {
  const error = parseStepFunctionError(event);

  if (error) {
    console.log("🧠 Error capturado en flujoPago:", error);

    return {
      resultado: "falloValidacion",
      error
    };
  }

  console.error("💥 Error inesperado al parsear el error:", event.error);

  return {
    resultado: "falloDesconocido",
    error: {
      message: "No se pudo interpretar el error original",
      raw: event.error
    }
  };
};
