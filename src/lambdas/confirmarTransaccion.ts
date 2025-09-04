import { ConfirmacionInput, ConfirmacionOutput } from "../types";

export const handler = async (event: ConfirmacionInput): Promise<ConfirmacionOutput> => {
if (!event.estado) {
  throw new Error(JSON.stringify({
    code: "FALTA_ESTADO",
    message: "No se recibió el estado de la transacción",
    hint: "Verifica que el paso anterior incluya el campo 'estado'"
  }));
}

 if (event.estado !== "aprobado") {
  throw new Error(JSON.stringify({
    code: "TRANSACCION_FALLIDA",
    message: "La transacción no fue aprobada",
    hint: "Verifica el resultado del pago antes de confirmar"
  }));
}

  return {
    confirmado: true,
    referencia: event.referencia,
    medio: event.medio,
    timestamp: new Date().toISOString()
  };
};
