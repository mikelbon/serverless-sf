"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAlumno = void 0;
const aws_sdk_1 = require("aws-sdk");
const uuid_1 = require("uuid");
const utils_1 = require("./utils");
const db = new aws_sdk_1.DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';
const TABLE_AULAS = 'Aulas';
const createAlumno = async (event) => {
    const data = JSON.parse(event.body || '{}');
    if (!data.nombre || !data.edad || !data.curso || !data.aulaId) {
        return {
            statusCode: 400,
            body: JSON.stringify({ message: 'Faltan campos obligatorios' }),
        };
    }
    const aula = await db.get({ TableName: TABLE_AULAS, Key: { aulaId: data.aulaId } }).promise();
    if (!aula.Item) {
        return {
            statusCode: 404,
            body: JSON.stringify({ error: 'Aula no encontrada' }),
        };
    }
    const alumno = {
        alumnoId: (0, uuid_1.v4)(),
        nombre: data.nombre,
        edad: data.edad,
        curso: data.curso,
        aulaId: data.aulaId,
        activo: data.activo ?? true,
    };
    await db.put({ TableName: TABLE_ALUMNOS, Item: alumno }).promise();
    return {
        statusCode: 201,
        headers: (0, utils_1.defaultHeaders)(),
        body: JSON.stringify(alumno),
    };
};
exports.createAlumno = createAlumno;
