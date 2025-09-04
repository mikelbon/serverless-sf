import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import { Alumno } from '../../models/alumno';
import { defaultHeaders } from './utils';

const db = new DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';

export const listAlumnosPorAula: APIGatewayProxyHandler = async (event) => {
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

export const listAlumnos: APIGatewayProxyHandler = async () => {
  const result = await db.scan({ TableName: TABLE_ALUMNOS }).promise();
  const alumnos = result.Items as Alumno[];

  return {
    statusCode: 200,
    headers: defaultHeaders(),
    body: JSON.stringify(alumnos),
  };
};
