export type MedioDePago = 'tarjeta' | 'yape';

export interface ValidacionInput {
    monto: number;
    medio: MedioDePago;
    usuarioId?: string;
}

export interface ValidacionOutput {
    validado: true;
    monto: number;
    medio: MedioDePago;
    usuarioId?: string;
}

export interface PagoInput extends ValidacionOutput{}

export interface PagoOutput{
    medio: MedioDePago;
    estado: 'aprobado' | 'rechazado';
    referencia: string;
}

export interface ConfirmacionInput extends PagoOutput{
  estado: 'aprobado' | 'rechazado';
  referencia: string;
  medio: MedioDePago;
  usuarioId?: string;
}

export interface ConfirmacionOutput {
   confirmado: boolean;
   referencia: string;
   medio: MedioDePago;
   timestamp: string;
}

