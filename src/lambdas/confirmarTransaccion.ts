import { ConfirmacionInput, ConfirmacionOutput } from "../types";
import { DynamoDBClient, PutItemCommand} from "@aws-sdk/client-dynamodb";

const dynamo = new DynamoDBClient({});

export const handler = async (event: ConfirmacionInput): Promise<ConfirmacionOutput> => {
  if (event.estado !== "aprobado") {
    throw new Error("Transacción fallida");
  }

  const timestamp = new Date().toISOString();

  await dynamo.send(new PutItemCommand({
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
