"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = async (event) => {
    return {
        medio: "yape",
        estado: "aprobado",
        referencia: `YAPE-${Date.now()}`
    };
};
exports.handler = handler;
