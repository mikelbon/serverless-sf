import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import { Alumno } from '../models/alumno';

const db = new DynamoDB.DocumentClient();
const TABLE_NAME = 'Alumnos';

export const createAlumno: APIGatewayProxyHandler = async (event) => {
  console.log('[CREATE] Event body:', event.body);

  const data = JSON.parse(event.body || '{}');

  if (!data.nombre || !data.edad || !data.curso) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Faltan campos obligatorios' })
    };
  }
  try {
    const alumno: Alumno = {
      alumnoId: uuidv4(),
      nombre: data.nombre,
      edad: data.edad,
      curso: data.curso,
      activo: data.activo ?? true
    };
    await db.put({ TableName: TABLE_NAME, Item: alumno }).promise();
    console.log(`[CREATE] Alumno creado: ${alumno.alumnoId} - ${alumno.nombre}`);
    return { statusCode: 201, body: JSON.stringify(alumno) };
  } catch (error: any) {
    console.error('[CREATE] Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Error interno', detalle: error.message })
    };
  }
};

export const getAlumno: APIGatewayProxyHandler = async (event) => {
  console.log('🔍 [getAlumno] Inicio de ejecución');
  const alumnoId = event.pathParameters?.id;
  if (!alumnoId) {
    console.warn('[getAlumno] ID no proporcionado en pathParameters');
    return {
      statusCode: 400,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'ID de alumno no proporcionado' }),
    };
  }
  try {
    const result = await db.get({ TableName: TABLE_NAME, Key: { alumnoId } }).promise();
    if (!result.Item) {
      console.info(`[getAlumno] Alumno con ID ${alumnoId} no encontrado`);
      return {
        statusCode: 404,
        headers: defaultHeaders(),
        body: JSON.stringify({ error: 'Alumno no encontrado' }),
      };
    }
    console.log(`[getAlumno] Alumno encontrado: ${JSON.stringify(result.Item)}`);
    const alumno = result.Item as Alumno;
    return {
      statusCode: 200,
      headers: defaultHeaders(),
      body: JSON.stringify(alumno),
    };
  } catch (error) {
    console.error('[getAlumno] Error inesperado:', error);
    return {
      statusCode: 500,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'Error interno del servidor' }),
    };
  }
};

export const updateAlumno: APIGatewayProxyHandler = async (event) => {
  console.log('[updateAlumno] Inicio de ejecución');

  const alumnoId = event.pathParameters?.id;
  if (!alumnoId) {
    console.warn('[updateAlumno] ID no proporcionado');
    return {
      statusCode: 400,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'ID de alumno no proporcionado' }),
    };
  }

  const data = JSON.parse(event.body || '{}');
  const { nombre, edad, curso, activo } = data;

  if (!nombre && !edad && !curso && typeof activo !== 'boolean') {
    console.warn('[updateAlumno] No se proporcionaron campos válidos para actualizar');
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
    const updated = await db
      .update({
        TableName: TABLE_NAME,
        Key: { alumnoId },
        UpdateExpression,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ReturnValues: 'ALL_NEW',
      })
      .promise();
    const alumnoActualizado = updated.Attributes as Alumno;

    console.log(`[updateAlumno] Alumno ${alumnoId} actualizado`);
    return {
      statusCode: 200,
      headers: defaultHeaders(),
      body: JSON.stringify(alumnoActualizado),
    };
  } catch (error) {
    console.error('[updateAlumno] Error al actualizar:', error);
    return {
      statusCode: 500,
      headers: defaultHeaders(),
      body: JSON.stringify({ error: 'Error interno del servidor' }),
    };
  }
};

export const deleteAlumno: APIGatewayProxyHandler = async (event) => {
  const alumnoId = event.pathParameters?.id;
  const alumno = await db.get({ TableName: TABLE_NAME, Key: { alumnoId } }).promise();
  await db.delete({ TableName: TABLE_NAME, Key: { alumnoId } }).promise();
  return {
    statusCode: 200,
    headers: defaultHeaders(),
    body: JSON.stringify(alumno.Item as Alumno),
  }
};

export const listAlumnos: APIGatewayProxyHandler = async () => {
  const result = await db.scan({ TableName: TABLE_NAME }).promise();
  const alumnos = result.Items as Alumno[];
  return { statusCode: 200, body: JSON.stringify(alumnos) };
}

const defaultHeaders = () => ({
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,OPTIONS',
  'Content-Type': 'application/json',
});