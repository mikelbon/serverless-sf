import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import { Alumno } from '../../models/alumno';
import { defaultHeaders } from './utils';

const db = new DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';
const TABLE_AULAS = 'Aulas';

export const createAlumno: APIGatewayProxyHandler = async (event) => {
  const data = JSON.parse(event.body || '{}');

  if (!data.nombre || !data.edad || !data.curso || !data.aulaId) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Faltan campos obligatorios' }),
    };
  }

  const aula = await db.get({ TableName: TABLE_AULAS, Key: { aulaId: data.aulaId } }).promise();
  if (!aula.Item) {
    return {
      statusCode: 404,
      body: JSON.stringify({ error: 'Aula no encontrada' }),
    };
  }

  const alumno: Alumno = {
    alumnoId: uuidv4(),
    nombre: data.nombre,
    edad: data.edad,
    curso: data.curso,
    aulaId: data.aulaId,
    activo: data.activo ?? true,
  };

  await db.put({ TableName: TABLE_ALUMNOS, Item: alumno }).promise();

  return {
    statusCode: 201,
    headers: defaultHeaders(),
    body: JSON.stringify(alumno),
  };
};
