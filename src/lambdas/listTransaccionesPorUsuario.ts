import { APIGatewayProxyHandler } from "aws-lambda";
import { DynamoDBClient, QueryCommand } from "@aws-sdk/client-dynamodb";

const dynamo = new DynamoDBClient({});

export const handler: APIGatewayProxyHandler = async (event) => {
  const usuarioId = event.pathParameters?.usuarioId;

  if (!usuarioId) {
    return { statusCode: 400, body: "usuarioId requerido" };
  }

  const result = await dynamo.send(new QueryCommand({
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


