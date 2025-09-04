"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const client_dynamodb_1 = require("@aws-sdk/client-dynamodb");
const dynamo = new client_dynamodb_1.DynamoDBClient({});
const handler = async (event) => {
    if (event.estado !== "aprobado") {
        throw new Error("Transacción fallida");
    }
    const timestamp = new Date().toISOString();
    await dynamo.send(new client_dynamodb_1.PutItemCommand({
        TableName: "Transacciones",
        Item: {
            referencia: { S: event.referencia },
            medio: { S: event.medio },
            estado: { S: event.estado },
            timestamp: { S: timestamp },
            usuarioId: { S: event.usuarioId ?? "desconocido" }
        }
    }));
    return {
        confirmado: true,
        referencia: event.referencia,
        medio: event.medio,
        timestamp
    };
};
exports.handler = handler;
