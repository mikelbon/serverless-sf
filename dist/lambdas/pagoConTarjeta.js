"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = async (event) => {
    return {
        medio: "tarjeta",
        estado: "aprobado",
        referencia: `TARJ-${Date.now()}`
    };
};
exports.handler = handler;
