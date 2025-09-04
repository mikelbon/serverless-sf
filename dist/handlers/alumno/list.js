"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listAlumnos = exports.listAlumnosPorAula = void 0;
const aws_sdk_1 = require("aws-sdk");
const utils_1 = require("./utils");
const db = new aws_sdk_1.DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';
const listAlumnosPorAula = async (event) => {
    const aulaId = event.pathParameters?.id;
    const result = await db.scan({
        TableName: TABLE_ALUMNOS,
        FilterExpression: 'aulaId = :aulaId',
        ExpressionAttributeValues: { ':aulaId': aulaId },
    }).promise();
    return {
        statusCode: 200,
        body: JSON.stringify(result.Items),
    };
};
exports.listAlumnosPorAula = listAlumnosPorAula;
const listAlumnos = async () => {
    const result = await db.scan({ TableName: TABLE_ALUMNOS }).promise();
    const alumnos = result.Items;
    return {
        statusCode: 200,
        headers: (0, utils_1.defaultHeaders)(),
        body: JSON.stringify(alumnos),
    };
};
exports.listAlumnos = listAlumnos;
