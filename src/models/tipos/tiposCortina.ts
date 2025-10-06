export const TiposCortina = {
  MONOBLOCK: "Monoblock",
  H25: "H25", 
  SIN_GUIA: "Sin Guia",
  PANEL: "Panel"
} as const;

export type TipoCortina = typeof TiposCortina[keyof typeof TiposCortina];

// Obtiene los valores válidos directamente del objeto TiposCortina
const TIPOS_CORTINA_VALIDOS: readonly TipoCortina[] = Object.values(TiposCortina);

export interface CortinaTipoItem {
  id: string;
  value: TipoCortina;
}

export const tiposCortinaList: CortinaTipoItem[] = Object.entries(TiposCortina).map(([key, value]) => ({
  id: key,
  value: value as TipoCortina
}));

// Type guard mejorado
export function esTipoCortina(valor: unknown): valor is TipoCortina {
  return typeof valor === "string" && 
         TIPOS_CORTINA_VALIDOS.includes(valor as TipoCortina);
}

// Función de parseo con mensaje de error detallado
export function parseTipoCortina(valor: unknown): TipoCortina {
  if (esTipoCortina(valor)) {
    return valor;
  }
  
  throw new Error(
    `Tipo de cortina inválido: ${String(valor)}. ` +
    `Valores válidos: ${TIPOS_CORTINA_VALIDOS.join(", ")}`
  );
}

