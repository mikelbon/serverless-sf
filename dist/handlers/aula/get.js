"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAula = void 0;
const aws_sdk_1 = require("aws-sdk");
const utils_1 = require("../alumno/utils"); // Reutilizamos los headers
const db = new aws_sdk_1.DynamoDB.DocumentClient();
const TABLE_AULAS = 'Aulas';
const getAula = async (event) => {
    const aulaId = event.pathParameters?.id;
    if (!aulaId) {
        return {
            statusCode: 400,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify({ error: 'ID de aula no proporcionado' }),
        };
    }
    try {
        const result = await db.get({
            TableName: TABLE_AULAS,
            Key: { aulaId },
        }).promise();
        if (!result.Item) {
            return {
                statusCode: 404,
                headers: (0, utils_1.defaultHeaders)(),
                body: JSON.stringify({ error: 'Aula no encontrada' }),
            };
        }
        const aula = result.Item;
        return {
            statusCode: 200,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify(aula),
        };
    }
    catch (error) {
        console.error('[getAula] Error inesperado:', error);
        return {
            statusCode: 500,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify({ error: 'Error interno del servidor' }),
        };
    }
};
exports.getAula = getAula;
