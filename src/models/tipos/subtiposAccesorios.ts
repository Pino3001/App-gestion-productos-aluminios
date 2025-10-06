

// SUBTIPOS QUE SE USARAN EN LA CLASE ACCESORIOS PARA ORGANIZAR LOS DISTINTOS SubtipoS DE ACCESORIOS EXISTENTES
// EXISTEN SUB SubtipoS PARA LAS ACCESORIOS CORTINAS Y PARA LOS ACCESORIOS DE LAS VENTANAS



/**
 * ---------- SECCION DE ACCESORIOS PARA CORTINAS ----------
 */

/**
 * @const Subtipos_Accesorio_Cort Subtipos usados para diferenciar los distintos Subtipos de accesorios para las cortinas
 */
export const Subtipos_Accesorio_Cort = {
  ACCESORIOS: "Accesorio",
  GUIAS: "Guia", 
  VARILLAS: "Varilla",
  MOTORES: "Motores y Accesorios"
} as const;

/**
 * @type SubtipoAccesorioCortina genera un Subtipo con la constante anterior
 */
export type SubtipoAccesorioCortina = typeof Subtipos_Accesorio_Cort[keyof typeof Subtipos_Accesorio_Cort];

/**
 * @interface AcceCortinaItem usado para listar los distintos Subtipos de accesorios de las cortinas y poder mostrarlos en un combo por ejemplo
 */
export interface AcceCortinaItem {
  id: string;
  value: SubtipoAccesorioCortina;
}

/**
 * @const SubtiposAccesorioCortList Lista de Subtipos de accesorios de Subtipo cortina, con la @interface AcceCortinaItem usada para poder mostrarse en combos y demas
 */
export const SubtiposAccesorioCortList: AcceCortinaItem[] = Object.entries(Subtipos_Accesorio_Cort).map(([key, value]) => ({
  id: key,
  value 
}));


/**
 * ---------- SECCION DE ACCESORIOS PARA VENTANAS ----------
 */

/**
 * @const Subtipos_Accesorio_Ventana Subtipos usados para diferenciar los distintos Subtipos de accesorios para las ventanas
 */
export const Subtipos_Accesorio_Vent = {
  ACCESORIOS: "Accesorios",
  SERIE20: "Serie 20",
  SERIE25: "Serie 25",
  SERIE30: "Serie 30",
  MAMPARA: "Mampara"
} as const;

/**
 * @type SubtipoAccesorioVentana genera un Subtipo con la constante anterior
 */
export type SubtipoAccesorioVentana = typeof Subtipos_Accesorio_Vent[keyof typeof Subtipos_Accesorio_Vent];

/**
 * @interface AcceVentanaItem usado para listar los distintos Subtipos de accesorios de las ventanas y poder mostrarlos en un combo por ejemplo
 */
export interface AcceVentanaItem {
  id: string;
  value: SubtipoAccesorioVentana;
}

/**
 * @const SubtiposAccesorioVentList Lista de Subtipos de accesorios de Subtipo ventana, con la @interface AcceVentanaItem usada para poder mostrarse en combos y demas
 */
export const SubtiposAccesorioVentList: AcceVentanaItem[] = Object.entries(Subtipos_Accesorio_Vent).map(([key, value]) => ({
  id: key,
  value 
}));


/**
 * ---------- SECCION DE SubtipoS GENERALES PARA LOS ACCESORIOS ----------
 */


/**
 * @type SubtipoAccesorio Subtipo combinado de @type SubtipoAccesorioCortina y @type SubtipoAccesorioVentana se usa en la Clase accesorio para definir los Subtipos generales
 */
export type SubtipoAccesorio = SubtipoAccesorioCortina | SubtipoAccesorioVentana;

/**
 * @array De solo lectura lara los valores validos de los Subtipos de accesorios
 */
const VALORES_ACCESORIOS_VALIDOS: readonly string[] = [
  ...Object.values(Subtipos_Accesorio_Cort),
  ...Object.values(Subtipos_Accesorio_Vent)
];



/**
 * 
 * @param valor Valor desconocido a verificar si pertenese a un Subtipo de accesorio
 * @returns Si el valor pertenece a @VALORES_ACCESORIOS_VALIDOS devuelve el valor desconociodo en formato @const SubtipoAccesorio
 */
export function esSubtipoAccesorioValido(valor: unknown): valor is SubtipoAccesorio {
  return typeof valor === "string" && 
         VALORES_ACCESORIOS_VALIDOS.includes(valor);
}

/**
 * Funcion de parceo a valores validos de Subtipo accesorio, utiliza @function esSubtipoAccesorioValido para validar el dato desconocido
 * @param valor 
 * @returns SubtipoAccesorio
 */
export function parseSubtipoAccesorio(valor: unknown): SubtipoAccesorio {
  if (esSubtipoAccesorioValido(valor)) {
    return valor;
  }
  
  throw new Error(
    `Subtipo de accesorio inválido: ${String(valor)}. ` +
    `Valores válidos: ${VALORES_ACCESORIOS_VALIDOS.join(", ")}`
  );
}

/**
 * ---------- CONFIGURACIÓN CENTRALIZADA DE SUBTIPOS ----------
 */

const CONFIGURACION_SUBTIPOS = {
  Cortina: Object.values(Subtipos_Accesorio_Cort),
  Ventana: Object.values(Subtipos_Accesorio_Vent)
} as const;

/**
 * Genera una cláusula SQL CHECK para validar subtipos según el tipo de accesorio
 * @param columnaTipo Nombre de la columna que almacena el tipo ('Cortina' o 'Ventana')
 * @param columnaSubtipo Nombre de la columna que almacena el subtipo
 * @returns Cláusula CHECK completa para usar en SQL
 */
export function generarClausulaCheckSubtipo(
  columnaTipo: string, 
  columnaSubtipo: string
): string {
  const condiciones = Object.entries(CONFIGURACION_SUBTIPOS)
    .map(([tipo, subtipos]) => {
      const valores = subtipos.map(v => `'${v}'`).join(', ');
      return `(${columnaTipo} = '${tipo}' AND ${columnaSubtipo} IN (${valores}))`;
    })
    .join(' OR ');

  return `(${condiciones})`;
}