"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAula = void 0;
const aws_sdk_1 = require("aws-sdk");
const uuid_1 = require("uuid");
const db = new aws_sdk_1.DynamoDB.DocumentClient();
const TABLE_AULAS = 'Aulas';
const createAula = async (event) => {
    const data = JSON.parse(event.body || '{}');
    if (!data.nombre || !data.capacidad || !data.turno) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: 'Faltan campos obligatorios' }),
        };
    }
    const aula = {
        aulaId: (0, uuid_1.v4)(),
        nombre: data.nombre,
        capacidad: data.capacidad,
        turno: data.turno,
    };
    await db.put({ TableName: TABLE_AULAS, Item: aula }).promise();
    return {
        statusCode: 201,
        body: JSON.stringify(aula),
    };
};
exports.createAula = createAula;
