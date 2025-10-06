import { Abertura } from "../../models/objects/Abertura";

export const DATABASE_NAME = "carpintelab.db";
export const DATABASE_VERSION = 1;

/**
 * @enum para gestionar los nombres de las tablas
 */
export const enum Tablas {
  db_version = "db_version",
  clientes = "clientes",
  acabados = "acabado",
  insumos = "insumo",
  cortinas = "cortina",
  series = "serie",
  accesorios = "accesorio",
  aberturas = "aberura",
  banderolas = "banderola_bano",
  ventana2Hojas = "ventana_2_hojas",
  ventana3Hojas = "ventana_3_hojas",
  puertas = "puerta",
  vidrios = "vidrio",
  mosquiteros = "mosquitero",
  perfiles = "perfile",
  kit_perfiles = "kit_perfiles",
  presupuestos = "presupuesto",
  insumoPresupuesto = "insumo_presupuesto",
}

export enum db_version {
  version = "version",
  updated_at = "updated_at",
}

/**
 * @enum clienteDB usado para nombrar columnas de tablas.
 * @type InsumoDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaCliente Definicion tabla DB
 */
export enum clienteDB {
  id = "id",
  nombre = "nombre",
  direccion = "direccion",
  contacto = "contacto",
  rut = "rut",
}
export type ClienteDBType = {
  [clienteDB.id]: number;
  [clienteDB.nombre]: string;
  [clienteDB.direccion]: string;
  [clienteDB.contacto]: string;
  [clienteDB.rut]: string;
};

/**
 * @enum unidadMedidaDB usado para nombrar columnas de tablas.
 * @type UnidadMedidaDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaUnidadMedida Definicion tabla DB
 */
export enum unidadMedidaDB {
  id = "id",
  tipo = "tipo",
  afix = "afix",
}
export type UnidadMedidaDBType = {
  [unidadMedidaDB.id]: number;
  [unidadMedidaDB.tipo]: string;
  [unidadMedidaDB.afix]: string;
};

/**
 * @enum acabadoDB usado para nombrar columnas de tablas.
 * @type AcabadoDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaAcabados Definicion tabla DB
 */
export enum acabadoDB {
  id = "id",
  nombre = "nombre",
  precio = "precio",
  precio_sq = "precio_sq"
}
export type AcabadoDBType = {
  [acabadoDB.id]: number;
  [acabadoDB.nombre]: string;
  [acabadoDB.precio]: number;
  [acabadoDB.precio_sq]: number;
};

/**
 * @enum insumosDB usado para nombrar columnas de tablas.
 * @type InsumoDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaInsumos Definicion tabla DB
 * @abstract
 */
export enum insumosDB {
  id = "id",
  tipo = "tipo",
}
export type InsumoDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
};

/**
 * @enum insumosDB usado para nombrar columnas de tablas.
 * @type InsumoDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaCortinas Definicion tabla DB
 * @class Cortina @extends Abertura
 */
export enum cortinasDB {
  id = "id",
  tipoCortina = "tipo_cortina",
  precio = "precio"
}
export type CortinaDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [cortinasDB.tipoCortina]: string;
  [cortinasDB.precio]: number;
};

/**
 * @enum seriesDB usado para nombrar columnas de tablas.
 * @type InsumoDBTypeusado para extraer de forma precisa los valores de las tablas
 * @function tablaSerie Definicion tabla DB
 */
export enum seriesDB {
  id = "id",
  nombre = "nombre",
}
export type SerieDBType = {
  [seriesDB.id]: number;
  [seriesDB.nombre]: string;
};

/**
 * @enum accesoriosDB usado para nombrar columnas de tablas.
 * @type AccesoriosDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaAccesorios Definicion tabla DB
 * @class Accesorio @extends Insumo
 */
export enum accesoriosDB {
  id = "id",
  tipoAccesorio = "tipo_accesorio",
  precio = "precio",
  subtipoAccesorio = "subtipo_accesorio"
}
export type AccesoriosDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [accesoriosDB.tipoAccesorio]: string;
  [accesoriosDB.precio]: number;
  [accesoriosDB.subtipoAccesorio]: string;
};

/**
 * @enum aberturasDB usado para nombrar columnas de tablas.
 * @type AberturaDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaAbertura Definicion tabla DB
 * @class Abertura @extends Insumo
 * @abstract
 */
export enum aberturasDB {
  id = "id",
  dimenciones = "dimenciones",
  serie = "serie_id",
  precio = "precio"
}
export type AberturaDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [aberturasDB.dimenciones]: string;
  [aberturasDB.serie]: number;
  [aberturasDB.precio]: number;
};

/**
 * @enum banderolaBanoDB usado para nombrar columnas de tablas.
 * @type BanderolaBanoDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaBanderolaBano Definicion tabla DB
 * @class BanderolaBano @extends Abertura
 */
export enum banderolaBanoDB {
  id = "id",
}
export type BanderolaBanoDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [aberturasDB.precio]: number;
  [aberturasDB.dimenciones]: string;
  [aberturasDB.serie]: number;
};

/**
 * @enum ventana2HojasDB usado para nombrar columnas de tablas.
 * @type Ventana2HojasDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaVentana2Hojas Definicion tabla DB
 * @class Ventana2Hojas @extends Abertura
 */
export enum ventana2HojasDB {
  id = "id",
}
export type Ventana2HojasDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [aberturasDB.precio]: number;
  [aberturasDB.dimenciones]: string;
  [aberturasDB.serie]: number;
};

/**
 * @enum ventana3HojasDB usado para nombrar columnas de tablas.
 * @type Ventana3HojasDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaVentana3Hojas Definicion tabla DB
 * @class Ventaja3ojas @extends Abertura
 */
export enum ventana3HojasDB {
  id = "id",
}
export type Ventana3HojasDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [aberturasDB.precio]: number;
  [aberturasDB.dimenciones]: string;
  [aberturasDB.serie]: number;
};

/**
 * @enum puertaDB usado para nombrar columnas de tablas.
 * @type PuertaDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaPuerta Definicion tabla DB
 * @class Puerta @extends Abertura
 */
export enum puertaDB {
  id = "id",
}
export type PuertaDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [aberturasDB.precio]: number;
  [aberturasDB.dimenciones]: string;
  [aberturasDB.serie]: number;
};

/**
 * @enum vidrioDB usado para nombrar columnas de tablas.
 * @type VidrioDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaVidrio Definicion tabla DB
 * @class Vidrio @extends Insumo
 */
export enum vidrioDB {
  id = "id",
  espesor = "espesor",
  precio = "precio"
}
export type VidrioDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [vidrioDB.espesor]: number;
  [vidrioDB.precio]: number;
};

/**
 * @enum mosquiteroDB usado para nombrar columnas de tablas.
 * @type MosquiteroDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaMosquitero Definicion tabla DB
 * @class Mosquitero @extends Insumo
 */
export enum mosquiteroDB {
  id = "id",
  precio = "precio"
}
export type MosquiteroDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [mosquiteroDB.precio]: number;
};

/**
 * @enum perfilesDB usado para nombrar columnas de tablas.
 * @type PerfilDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaPerfil Definicion tabla DB
 * @class Perfil @extends Insumo
 */
export enum perfilesDB {
  id = "id",
  gramosMetro = "gramos_metro",
  serie = "serie_id",
}
export type PerfilDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [perfilesDB.gramosMetro]: number;
  [perfilesDB.serie]: number;
};

/**
 * @enum kitPerfilesDB usado para nombrar columnas de tablas.
 * @type KitPerfilDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaKitPerfil Definicion tabla DB
 * @class KitPerfil @extends Insumo
 */
export enum kitPerfilesDB {
  id = "id",
  serie = "serie_id",
  precio = "precio"
}
export type KitPerfilDBType = {
  [insumosDB.id]: number;
  [insumosDB.tipo]: string;
  [kitPerfilesDB.serie]: number;
  [kitPerfilesDB.precio]: number;
};

/**
 * @enum presupuestosDB usado para nombrar columnas de tablas.
 * @type PresupuestoDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaPresupuesto Definicion tabla DB
 */
export enum presupuestosDB {
  id = "id",
  fecha = "fecha",
  precioTotal = "precio_total",
  cliente = "cliente_id",
}
export type PresupuestoDBType = {
  [presupuestosDB.id]: number;
  [presupuestosDB.fecha]: string;
  [presupuestosDB.precioTotal]: number;
  [presupuestosDB.cliente]: number;
};

/**
 * @enum insumoPresupuestoDB usado para nombrar columnas de tablas.
 * @type InsumoPresupuestoDBType usado para extraer de forma precisa los valores de las tablas
 * @function tablaInsumoPresupuesto Definicion tabla DB
 */
export enum insumoPresupuestoDB {
  id = "id",
  subTotal = "sub_total",
  cantidad = "cantidad",
  insumo = "insumo_id",
  presupuesto = "presupuesto_id",
  propiedades_insumos = "propiedades_insumos"
}
export type InsumoPresupuestoDBType = {
  [insumoPresupuestoDB.id]: number;
  [insumoPresupuestoDB.subTotal]: number;
  [insumoPresupuestoDB.cantidad]: number;
  [insumoPresupuestoDB.insumo]: number;
  [insumoPresupuestoDB.presupuesto]: number;
  [insumoPresupuestoDB.propiedades_insumos]: string;
};


