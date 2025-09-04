import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDB } from 'aws-sdk';
import { Aula } from '../../models/aula';
import { v4 as uuidv4 } from 'uuid';

const db = new DynamoDB.DocumentClient();
const TABLE_AULAS = 'Aulas';

export const createAula: APIGatewayProxyHandler = async (event) => {
    const data = JSON.parse(event.body || '{}');

    if (!data.nombre || !data.capacidad || !data.turno) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: 'Faltan campos obligatorios' }),
        };
    }

    const aula: Aula = {
        aulaId: uuidv4(),
        nombre: data.nombre,
        capacidad: data.capacidad,
        turno: data.turno,
    };

    await db.put({ TableName: TABLE_AULAS, Item: aula }).promise();

    return {
        statusCode: 201,
        body: JSON.stringify(aula),
    };
};