"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = async (event) => {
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
exports.handler = handler;
