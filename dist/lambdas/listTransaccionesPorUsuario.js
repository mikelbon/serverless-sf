"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const dynamo = new client_dynamodb_1.DynamoDBClient({});
const handler = async (event) => {
    const usuarioId = event.pathParameters?.usuarioId;
    if (!usuarioId) {
        return { statusCode: 400, body: "usuarioId requerido" };
    }
    const result = await dynamo.send(new client_dynamodb_1.QueryCommand({
        TableName: "Transacciones",
        IndexName: "UsuarioIndex",
        KeyConditionExpression: "usuarioId = :uid",
        ExpressionAttributeValues: {
            ":uid": { S: usuarioId }
        }
    }));
    const transacciones = result.Items?.map(item => ({
        referencia: item.referencia.S,
        medio: item.medio.S,
        estado: item.estado.S,
        timestamp: item.timestamp.S
    })) ?? [];
    return {
        statusCode: 200,
        body: JSON.stringify(transacciones)
    };
};
exports.handler = handler;
