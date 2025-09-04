
import { PagoInput, PagoOutput } from '../types';

export const handler = async (event: PagoInput): Promise<PagoOutput> => {
  return {
    medio: "tarjeta",
    estado: "aprobado",
    referencia: `TARJ-${Date.now()}`
  };
};