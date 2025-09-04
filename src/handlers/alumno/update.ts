import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { Alumno } from '../../models/alumno';
import { defaultHeaders } from './utils';

const db = new DynamoDB.DocumentClient();
const TABLE_ALUMNOS = 'Alumnos';

export const updateAlumno: APIGatewayProxyHandler = async (event) => {
  const alumnoId = event.pathParameters?.id;
  if (!alumnoId) {
    return {
      statusCode: 400,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'ID de alumno no proporcionado' }),
    };
  }

  const data = JSON.parse(event.body || '{}');
  const { nombre, edad, curso, activo } = data;

  if (!nombre && !edad && !curso && typeof activo !== 'boolean') {
    return {
      statusCode: 400,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'No se proporcionaron campos válidos para actualizar' }),
    };
  }

  const updateExpressions = [];
  const expressionAttributeNames: Record<string, string> = {};
  const expressionAttributeValues: Record<string, any> = {};

  if (nombre) {
    updateExpressions.push('#nombre = :nombre');
    expressionAttributeNames['#nombre'] = 'nombre';
    expressionAttributeValues[':nombre'] = nombre;
  }
  if (edad) {
    updateExpressions.push('#edad = :edad');
    expressionAttributeNames['#edad'] = 'edad';
    expressionAttributeValues[':edad'] = edad;
  }
  if (curso) {
    updateExpressions.push('#curso = :curso');
    expressionAttributeNames['#curso'] = 'curso';
    expressionAttributeValues[':curso'] = curso;
  }
  if (typeof activo === 'boolean') {
    updateExpressions.push('#activo = :activo');
    expressionAttributeNames['#activo'] = 'activo';
    expressionAttributeValues[':activo'] = activo;
  }

  const UpdateExpression = 'SET ' + updateExpressions.join(', ');

  try {
    const updated = await db.update({
      TableName: TABLE_ALUMNOS,
      Key: { alumnoId },
      UpdateExpression,
      ExpressionAttributeNames: expressionAttributeNames,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: 'ALL_NEW',
    }).promise();

    const alumnoActualizado = updated.Attributes as Alumno;

    return {
      statusCode: 200,
      headers: defaultHeaders(),
      body: JSON.stringify(alumnoActualizado),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'Error interno del servidor' }),
    };
  }
};
