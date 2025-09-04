"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listAulas = void 0;
const aws_sdk_1 = require("aws-sdk");
const utils_1 = require("../alumno/utils"); // Reutilizamos los headers
const db = new aws_sdk_1.DynamoDB.DocumentClient();
const TABLE_AULAS = 'Aulas';
const listAulas = async () => {
    try {
        const result = await db.scan({ TableName: TABLE_AULAS }).promise();
        const aulas = result.Items;
        return {
            statusCode: 200,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify(aulas),
        };
    }
    catch (error) {
        console.error('[listAulas] Error al listar aulas:', error);
        return {
            statusCode: 500,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify({ error: 'Error interno del servidor' }),
        };
    }
};
exports.listAulas = listAulas;
