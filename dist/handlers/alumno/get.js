"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAlumno = void 0;
const aws_sdk_1 = require("aws-sdk");
const utils_1 = require("./utils");
const db = new aws_sdk_1.DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';
const getAlumno = async (event) => {
    const alumnoId = event.pathParameters?.id;
    if (!alumnoId) {
        return {
            statusCode: 400,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify({ error: 'ID de alumno no proporcionado' }),
        };
    }
    try {
        const result = await db.get({ TableName: TABLE_ALUMNOS, Key: { alumnoId } }).promise();
        if (!result.Item) {
            return {
                statusCode: 404,
                headers: (0, utils_1.defaultHeaders)(),
                body: JSON.stringify({ error: 'Alumno no encontrado' }),
            };
        }
        const alumno = result.Item;
        return {
            statusCode: 200,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify(alumno),
        };
    }
    catch (error) {
        return {
            statusCode: 500,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify({ error: 'Error interno del servidor' }),
        };
    }
};
exports.getAlumno = getAlumno;
