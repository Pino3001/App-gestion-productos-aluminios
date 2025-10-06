
export const TiposAccesorios = {
    VENTANA: "Ventana",
    CORTINA: "Cortina", 
} as const;

export type TipoAccesorio = typeof TiposAccesorios[keyof typeof TiposAccesorios];

// Obtiene los valores válidos directamente del objeto TiposCortina
const TIPOS_ACCESORIOS_VALIDOS: readonly TipoAccesorio[] = Object.values(TiposAccesorios);

export interface AccesorioTipoItem {
  id: string;
  value: TipoAccesorio;
}

export const tiposAccesoriosList: AccesorioTipoItem[] = Object.entries(TiposAccesorios).map(([key, value]) => ({
  id: key,
  value: value as TipoAccesorio
}));

//Valida tipos de accesorios
export function esTipoAccesorio(valor: unknown): valor is TipoAccesorio {
  return typeof valor === "string" && 
         TIPOS_ACCESORIOS_VALIDOS.includes(valor as TipoAccesorio);
}

// Función de parseo con mensaje de error detallado
export function parseTipoAccesorio(valor: unknown): TipoAccesorio {
  if (esTipoAccesorio(valor)) {
    return valor;
  }
  
  throw new Error(
    `Tipo de Accesorio inválido: ${String(valor)}. ` +
    `Valores válidos: ${TIPOS_ACCESORIOS_VALIDOS.join(", ")}`
  );
}