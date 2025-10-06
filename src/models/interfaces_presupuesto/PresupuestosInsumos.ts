export type TipoInsumo = {
  id: number;
  tipo: string;
};

export const tiposInsumo: TipoInsumo[] = [
  { id: 1, tipo: "Perfiles" },
  { id: 2, tipo: "Cortinas" },
  { id: 3, tipo: "Vidrios" },
  { id: 4, tipo: "Accesorios Ventana" },
  { id: 5, tipo: "Accesorios Cortina" },
  { id: 6, tipo: "Kit Perfiles" },
];

export interface PresupuestoVidrio {
  tipo: "vidrio";
  dimensiones: [number, number]; // ancho - alto en mm
  precio_m2: number;
}

export interface PresupuestoPerfil {
  tipo: "perfil";
  largoCM: number;
  acabado_id: number;
  precio_acabado: number;
}

export interface PresupuestoCortina {
  tipo: "cortina";
  dimensiones: [number, number]; // ancho - alto en mm
  precio_m2: number;
  multiplicador: number;
}

export interface PresupuestoAccesorio {
  tipo: "accesorio";
  multiplicador: number;
}

export interface PresupuestoKit {
  tipo: "kit";
  acabado_id: number;
}

export type PropiedadesPresupuesto = PresupuestoVidrio | PresupuestoPerfil | PresupuestoCortina | PresupuestoAccesorio | PresupuestoKit;
