export type Actividad = "Ejercicio" | "Respiración";

export type Registro = {
  id: number;
  actividad: Actividad;
  tiempo: number;
  fecha: string;
  diaRutina?: string;
  grupoRutina?: string;
  calorias?: number;
  pasos?: number;
};