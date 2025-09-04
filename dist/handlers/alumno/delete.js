"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAlumno = void 0;
const aws_sdk_1 = require("aws-sdk");
const utils_1 = require("./utils");
const db = new aws_sdk_1.DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';
const deleteAlumno = async (event) => {
    const alumnoId = event.pathParameters?.id;
    if (!alumnoId) {
        return {
            statusCode: 400,
            headers: (0, utils_1.defaultHeaders)(),
            body: JSON.stringify({ error: 'ID de alumno no proporcionado' }),
        };
    }
    const alumno = await db.get({ TableName: TABLE_ALUMNOS, Key: { alumnoId } }).promise();
    await db.delete({ TableName: TABLE_ALUMNOS, Key: { alumnoId } }).promise();
    return {
        statusCode: 200,
        headers: (0, utils_1.defaultHeaders)(),
        body: JSON.stringify(alumno.Item),
    };
};
exports.deleteAlumno = deleteAlumno;
