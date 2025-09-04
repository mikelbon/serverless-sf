"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const parseStepFunctionError_1 = require("../utils/parseStepFunctionError");
const handler = async (event) => {
    const error = (0, parseStepFunctionError_1.parseStepFunctionError)(event);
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
exports.handler = handler;
