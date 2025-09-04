export interface Aula {
    aulaId: string;
    nombre: string;
    capacidad: number;
    turno: 'mañana' | 'tarde' | 'noche';
}