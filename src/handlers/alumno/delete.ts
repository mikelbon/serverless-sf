import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { Alumno } from '../../models/alumno';
import { defaultHeaders } from './utils';

const db = new DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';

export const deleteAlumno: APIGatewayProxyHandler = async (event) => {
  const alumnoId = event.pathParameters?.id;
  if (!alumnoId) {
    return {
      statusCode: 400,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'ID de alumno no proporcionado' }),
    };
  }

  const alumno = await db.get({ TableName: TABLE_ALUMNOS, Key: { alumnoId } }).promise();
  await db.delete({ TableName: TABLE_ALUMNOS, Key: { alumnoId } }).promise();

  return {
    statusCode: 200,
    headers: defaultHeaders(),
    body: JSON.stringify(alumno.Item as Alumno),
  };
};
