import { ValidacionInput, ValidacionOutput } from '../types';

export const handler = async (event: ValidacionInput): Promise<ValidacionOutput> => {
  const { monto, medio, usuarioId } = event;
  console.log("Payload recibido:", JSON.stringify(event, null, 2));


if (typeof monto !== 'number' || monto <= 0) {
  throw new Error(JSON.stringify({
    code: "VALIDACION_MONTO",
    message: "Monto inválido",
    hint: "Debe ser un número mayor a 0"
  }));
}

  if (medio !== 'tarjeta' && medio !== 'yape') {
    throw new Error("Medio de pago no soportado");
  }

  return {
    validado: true,
    monto,
    medio,
    usuarioId
  };
};