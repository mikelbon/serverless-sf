import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { Aula } from '../../models/aula';
import { defaultHeaders } from '../alumno/utils'; // Reutilizamos los headers

const db = new DynamoDB.DocumentClient();
const TABLE_AULAS = 'Aulas';

export const listAulas: APIGatewayProxyHandler = async () => {
  try {
    const result = await db.scan({ TableName: TABLE_AULAS }).promise();
    const aulas = result.Items as Aula[];

    return {
      statusCode: 200,
      headers: defaultHeaders(),
      body: JSON.stringify(aulas),
    };
  } catch (error) {
    console.error('[listAulas] Error al listar aulas:', error);
    return {
      statusCode: 500,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'Error interno del servidor' }),
    };
  }
};
