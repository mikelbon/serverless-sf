import { PagoInput, PagoOutput } from '../types';

export const handler = async (event: PagoInput): Promise<PagoOutput> => {
  return {
    medio: "yape",
    estado: "aprobado",
    referencia: `YAPE-${Date.now()}`
  };
};
