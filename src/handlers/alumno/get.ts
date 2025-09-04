import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { Alumno } from '../../models/alumno';
import { defaultHeaders } from './utils';

const db = new DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';

export const getAlumno: APIGatewayProxyHandler = async (event) => {
  const alumnoId = event.pathParameters?.id;
  if (!alumnoId) {
    return {
      statusCode: 400,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'ID de alumno no proporcionado' }),
    };
  }

  try {
    const result = await db.get({ TableName: TABLE_ALUMNOS, Key: { alumnoId } }).promise();
    if (!result.Item) {
      return {
        statusCode: 404,
        headers: defaultHeaders(),
        body: JSON.stringify({ error: 'Alumno no encontrado' }),
      };
    }

    const alumno = result.Item as Alumno;
    return {
      statusCode: 200,
      headers: defaultHeaders(),
      body: JSON.stringify(alumno),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'Error interno del servidor' }),
    };
  }
};
