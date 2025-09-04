import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { Aula } from '../../models/aula';
import { defaultHeaders } from '../alumno/utils'; // Reutilizamos los headers

const db = new DynamoDB.DocumentClient();
const TABLE_AULAS = 'Aulas';

export const getAula: APIGatewayProxyHandler = async (event) => {
  const aulaId = event.pathParameters?.id;

  if (!aulaId) {
    return {
      statusCode: 400,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'ID de aula no proporcionado' }),
    };
  }

  try {
    const result = await db.get({
      TableName: TABLE_AULAS,
      Key: { aulaId },
    }).promise();

    if (!result.Item) {
      return {
        statusCode: 404,
        headers: defaultHeaders(),
        body: JSON.stringify({ error: 'Aula no encontrada' }),
      };
    }

    const aula = result.Item as Aula;

    return {
      statusCode: 200,
      headers: defaultHeaders(),
      body: JSON.stringify(aula),
    };
  } catch (error) {
    console.error('[getAula] Error inesperado:', error);
    return {
      statusCode: 500,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'Error interno del servidor' }),
    };
  }
};
