"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const dynamo = new client_dynamodb_1.DynamoDBClient({});
const handler = async (event) => {
    const referencia = event.pathParameters?.referencia;
    if (!referencia) {
        return { statusCode: 400, body: "Referencia requerida" };
    }
    const result = await dynamo.send(new client_dynamodb_1.GetItemCommand({
        TableName: "Transacciones",
        Key: { referencia: { S: referencia } }
    }));
    if (!result.Item) {
        return { statusCode: 404, body: "Transacción no encontrada" };
    }
    const transaccion = {
        referencia: result.Item.referencia.S,
        medio: result.Item.medio.S,
        estado: result.Item.estado.S,
        timestamp: result.Item.timestamp.S,
        usuarioId: result.Item.usuarioId?.S ?? "desconocido"
    };
    return {
        statusCode: 200,
        body: JSON.stringify(transaccion)
    };
};
exports.handler = handler;
