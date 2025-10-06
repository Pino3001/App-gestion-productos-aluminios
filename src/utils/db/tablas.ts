import { SQLiteDatabase } from "expo-sqlite";
import {
  aberturasDB,
  acabadoDB,
  accesoriosDB,
  banderolaBanoDB,
  clienteDB,
  cortinasDB,
  insumoPresupuestoDB,
  insumosDB,
  kitPerfilesDB,
  mosquiteroDB,
  perfilesDB,
  presupuestosDB,
  puertaDB,
  seriesDB,
  Tablas,
  ventana2HojasDB,
  ventana3HojasDB,
  vidrioDB,
} from "../variables/tiposDB";
import { Acabado } from "../../models/objects/Acabado";
import { Insumo } from "../../models/objects/Insumo";
import { Cortina } from "../../models/objects/Cortina";
import { Serie } from "../../models/objects/Serie";
import { Accesorio } from "../../models/objects/Accesorio";
import { Vidrio } from "../../models/objects/Vidrio";
import { Mosquitero } from "../../models/objects/Mosquitero";
import { Perfil } from "../../models/objects/Perfil";
import {
  acabadoGenerator,
  accesoriosGenerator,
  cortinasGenerator,
  kitPerfilGenerator,
  perfilGenerator,
  serieGenerator,
  vidrioGenerator,
} from "../scripts/scriptsInsertDB";
import { db } from "../../models/singleton/database.instance"; // Importa la instancia única
import { esTipoCortina } from "../../models/tipos/tiposCortina";
import { esTipoAccesorio } from "../../models/tipos/tiposAccesorios";
import { KitPerfil } from "../../models/objects/KitPerfil";
import {
  esSubtipoAccesorioValido,
  generarClausulaCheckSubtipo,
} from "../../models/tipos/subtiposAccesorios";

/**
 * @param db Instanca de La Base de Datos para crear las tablas.
 */
export default async function inicializarTablas() {
  try {
    await tablaCliente();
    await tablaSerie();
    await tablaAcabados();
    await tablaInsumos();
    await tablaCortinas();
    await tablaAccesorios();
    await tablaAbertura();
    await tablaBanderolaBano();
    await tablaVentana2Hojas();
    await tablaVentana3Hojas();
    await tablaPuerta();
    await tablaVidrio();
    await tablaMosquitero();
    await tablaPerfil();
    await tablaKitPerfil();
    await tablaPresupuesto();
    await tablaInsumoPresupuesto();
  } catch (error) {
    console.error("Error al inicializar las tablas:", error);
    throw error;
  }
}

/**
 * @class Cliente {
 *  id: number;
 *  nombre: string;
 *  direccion: string;
 *  contacto: string;
 *  }
 */
const tablaCliente = async () => {
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.clientes} (
            ${clienteDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${clienteDB.nombre} TEXT NOT NULL,
            ${clienteDB.direccion} TEXT,
            ${clienteDB.contacto} TEXT,
            ${clienteDB.rut} TEXT
      );
    `);
};

/**
 * @class Acabado {
 *  id: number;
 *  nombre: string;
 *  precio: string;
 *  }
 * Inserta datos pre cargados de una lista ya definida de Acabados.
 */
const tablaAcabados = async () => {
  // 1. Crear la tabla Acabados
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.acabados} (
            ${acabadoDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${acabadoDB.nombre} TEXT NOT NULL,
            ${acabadoDB.precio} REAL NOT NULL,
            ${acabadoDB.precio_sq} REAL NOT NULL
      );
    `);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.acabados}`
  );
  // Maneja los null
  const count = result ? result.count : 0;

  // 3. Inserción de datos iniciales
  const acabadodata: Acabado[] = acabadoGenerator(); // eliminar cuando cree la lista

  if (count === 0 && acabadodata?.length > 0) {
    await db.execAsync("BEGIN TRANSACTION");
    try {
      for (const acabado of acabadodata) {
        await db.runAsync(
          `INSERT INTO ${Tablas.acabados} (
              ${acabadoDB.nombre}, 
              ${acabadoDB.precio},
              ${acabadoDB.precio_sq}
            ) VALUES (?, ?, ?)`,
          [acabado.nombre, acabado.precio, acabado.precio_sq]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @abstract
 * @class Insumo {
 *  id: number;
 *  tipo: string;
 *  precio: string;
 *  }
 * Inserta datos pre cargados de una lista ya definida de Insumos.
 */
const tablaInsumos = async () => {
  // 1. Crear la tabla Insumo
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.insumos} (
            ${insumosDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${insumosDB.tipo} TEXT NOT NULL
      );
    `);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.insumos}`
  );
  // Maneja los null
  const count = result ? result.count : 0;
  // 3. Inserción de datos iniciales
  const insumodata: Insumo[] = []; // eliminar cuando cree la lista

  if (count === 0 && insumodata?.length > 0) {
    await db.execAsync("BEGIN TRANSACTION");
    try {
      for (const insumo of insumodata) {
        await db.runAsync(
          `INSERT INTO ${Tablas.insumos} (
              ${insumosDB.tipo}
            ) VALUES (?)`,
          [insumo.tipo]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @class Cortina {
 *  }
 * @extends Insumo
 * Inserta datos pre cargados de una lista ya definida de Cortinas.
 */
const tablaCortinas = async () => {
  // 1. Crear la tabla Cortinas
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.cortinas} (
            ${cortinasDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${cortinasDB.tipoCortina} TEXT CHECK (${cortinasDB.tipoCortina} IN ('Monoblock', 'H25', 'Sin Guia', 'Panel')),
            ${cortinasDB.precio} REAL NOT NULL,
            FOREIGN KEY (${cortinasDB.id}) REFERENCES ${Tablas.insumos}(${insumosDB.id}) ON DELETE CASCADE
      );
    `);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.cortinas}`
  );
  // Maneja los null
  const count = result ? result.count : 0;
  // 3. Inserción de datos iniciales
  const cortinasdata: Cortina[] = cortinasGenerator(); // eliminar cuando cree la lista

  if (count === 0 && cortinasdata?.length > 0) {
    // Validar que el tipo de cortina sea correcto
    for (const cortina of cortinasdata) {
      if (!esTipoCortina(cortina.tipoCortina)) {
        throw new Error(`Tipo de cortina inválido: ${cortina.tipoCortina}`);
      }
    }
    await db.execAsync("BEGIN TRANSACTION");
    try {
      // 1. Insertar en tabla insumos
      for (const cortina of cortinasdata) {
        const resultID = await db.runAsync(
          `INSERT INTO ${Tablas.insumos} (
              ${insumosDB.tipo}
            ) VALUES (?)`,
          [cortina.tipo]
        );
        // 2. Insertar en tabla cortinas
        await db.runAsync(
          `INSERT INTO ${Tablas.cortinas} (
        ${cortinasDB.id},
        ${cortinasDB.tipoCortina},
        ${cortinasDB.precio}
      ) VALUES (?, ?, ?)`,
          [resultID.lastInsertRowId, cortina.tipoCortina, cortina.precio]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @class Serie {
 * id: number;
 * nombre: string;
 *  }
 * Inserta datos pre cargados de una lista ya definida de Series.
 */
const tablaSerie = async () => {
  // 1. Crear la tabla Series
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.series} (
            ${seriesDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${seriesDB.nombre} TEXT NOT NULL
            );
    `);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.series}`
  );
  // Maneja los null
  const count = result ? result.count : 0;
  // 3. Inserción de datos iniciales
  const seriesdata: Serie[] = serieGenerator(); // eliminar cuando cree la lista

  if (count === 0 && seriesdata?.length > 0) {
    await db.execAsync("BEGIN TRANSACTION");
    try {
      // 1. Insertar en tabla Serie
      for (const serie of seriesdata) {
        await db.runAsync(
          `INSERT INTO ${Tablas.series} (
              ${seriesDB.nombre}
            ) VALUES (?)`,
          [serie.nombre]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @class Accesorios {
 * serie: Serie
 *  }
 * @extends Insumo
 * Inserta datos pre cargados de una lista ya definida de Accesorios.
 */
const tablaAccesorios = async () => {
  // 1. Crear la tabla Accesorios
  await db.execAsync(`
  CREATE TABLE IF NOT EXISTS ${Tablas.accesorios} (
      ${accesoriosDB.id} INTEGER PRIMARY KEY NOT NULL,
      ${accesoriosDB.tipoAccesorio} TEXT CHECK(${
    accesoriosDB.tipoAccesorio
  } IN ('Cortina', 'Ventana')),
      ${accesoriosDB.subtipoAccesorio} TEXT CHECK ${generarClausulaCheckSubtipo(
    accesoriosDB.tipoAccesorio,
    accesoriosDB.subtipoAccesorio
  )},
      ${accesoriosDB.precio} REAL NOT NULL,
      FOREIGN KEY (${accesoriosDB.id}) REFERENCES ${Tablas.insumos}(${
    insumosDB.id
  }) ON DELETE CASCADE
  )
`);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.accesorios}`
  );

  // Maneja los null
  const count = result ? result.count : 0;

  // 3. Inserción de datos iniciales
  const accesoriosdata: Accesorio[] = accesoriosGenerator(); // eliminar cuando cree la lista

  if (count === 0 && accesoriosdata?.length > 0) {
    // Validar que el tipo de cortina sea correcto
    for (const accesorio of accesoriosdata) {
      if (!esTipoAccesorio(accesorio.tipoAccesorio)) {
        throw new Error(
          `Tipo de accesorio inválido: ${accesorio.tipoAccesorio}`
        );
      }
      if (!esSubtipoAccesorioValido(accesorio.subtipoAccesorio)) {
        throw new Error(
          `Subtipo de accesorio inválido: ${accesorio.subtipoAccesorio}`
        );
      }
    }
    await db.execAsync("BEGIN TRANSACTION");
    try {
      // 1. Insertar en tabla Accesorio
      for (const accesorio of accesoriosdata) {
        const resultID = await db.runAsync(
          `INSERT INTO ${Tablas.insumos} (
              ${insumosDB.tipo}
            ) VALUES (?)`,
          [accesorio.tipo]
        );

        // 2. Insertar en tabla Accesorios
        await db.runAsync(
          `INSERT INTO ${Tablas.accesorios} (
        ${accesoriosDB.id},
        ${accesoriosDB.tipoAccesorio},
        ${accesoriosDB.subtipoAccesorio},
        ${accesoriosDB.precio}
      ) VALUES (?, ?, ?, ?)`,
          [
            resultID.lastInsertRowId,
            accesorio.tipoAccesorio,
            accesorio.subtipoAccesorio,
            accesorio.precio,
          ]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @class Abertura {
 *  dimenciones: string;
 *  serie: Serie;
 *  }
 * @abstract
 * @extends Insumo
 */
const tablaAbertura = async () => {
  // 1. Crear la tabla Aberturas
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.aberturas} (
            ${aberturasDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${aberturasDB.dimenciones} TEXT NOT NULL,
            ${aberturasDB.serie} INTEGER NOT NULL,
            ${aberturasDB.precio} REAL NOT NULL,
            FOREIGN KEY (${aberturasDB.serie}) REFERENCES ${Tablas.series}(${seriesDB.id}),
            FOREIGN KEY (${aberturasDB.id}) REFERENCES ${Tablas.insumos}(${insumosDB.id}) ON DELETE CASCADE
      );
    `);
};

/**
 * @class BanderolaBano {
 *  }
 * @extends Abertura
 */
const tablaBanderolaBano = async () => {
  // 1. Crear la tabla BanderolaBano
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.banderolas} (
            ${banderolaBanoDB.id} INTEGER PRIMARY KEY NOT NULL,
            FOREIGN KEY (${banderolaBanoDB.id}) REFERENCES ${Tablas.aberturas}(${aberturasDB.id}) ON DELETE CASCADE
      );
    `);
};

/**
 * @class Ventana2Hojas {
 *  }
 * @extends Abertura
 */
const tablaVentana2Hojas = async () => {
  // 1. Crear la tabla para ventanas 2 hojas
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.ventana2Hojas} (
            ${ventana2HojasDB.id} INTEGER PRIMARY KEY NOT NULL,
            FOREIGN KEY (${ventana2HojasDB.id}) REFERENCES ${Tablas.aberturas}(${aberturasDB.id}) ON DELETE CASCADE
      );
    `);
};

/**
 * @class Ventana3Hojas {
 *  }
 * @extends Abertura
 */
const tablaVentana3Hojas = async () => {
  // 1. Crear la tabla para ventanas 3 hojas
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.ventana3Hojas} (
            ${ventana3HojasDB.id} INTEGER PRIMARY KEY NOT NULL,
            FOREIGN KEY (${ventana3HojasDB.id}) REFERENCES ${Tablas.aberturas}(${aberturasDB.id}) ON DELETE CASCADE
      );
    `);
};

/**
 * @class Puerta {
 *  }
 * @extends Abertura
 */
const tablaPuerta = async () => {
  // 1. Crear la tabla para Puerta
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.puertas} (
            ${puertaDB.id} INTEGER PRIMARY KEY NOT NULL,
            FOREIGN KEY (${puertaDB.id}) REFERENCES ${Tablas.aberturas}(${aberturasDB.id}) ON DELETE CASCADE
      );
    `);
};

/**
 * @class Vidrio {
 *   public espesor: number;
 *  }
 * @extends Insumo
 * Inserta datos pre cargados de una lista ya definida de Vidrios.
 */
const tablaVidrio = async () => {
  // 1. Crear la tabla Vidrio
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.vidrios} (
            ${vidrioDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${vidrioDB.espesor} REAL NOT NULL,
            ${vidrioDB.precio} REAL NOT NULL,
            FOREIGN KEY (${vidrioDB.id}) REFERENCES ${Tablas.insumos}(${insumosDB.id}) ON DELETE CASCADE
      );
    `);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.vidrios}`
  );

  // Maneja los null
  const count = result ? result.count : 0;

  // 3. Inserción de datos iniciales
  const vidriosData: Vidrio[] = vidrioGenerator(); // eliminar cuando cree la lista

  if (count === 0 && vidriosData?.length > 0) {
    await db.execAsync("BEGIN TRANSACTION");
    try {
      // Insertar en tablas correspondiendes
      for (const vidrio of vidriosData) {
        // 1. Insertar en tabla Insumo
        const resultID = await db.runAsync(
          `INSERT INTO ${Tablas.insumos} (
              ${insumosDB.tipo}
            ) VALUES (?)`,
          [vidrio.tipo]
        );

        // 2. Insertar en tabla Vidrio
        await db.runAsync(
          `INSERT INTO ${Tablas.vidrios} (
        ${vidrioDB.id},
        ${vidrioDB.espesor},
        ${vidrioDB.precio}
      ) VALUES (?, ?, ?)`,
          [resultID.lastInsertRowId, vidrio.espesor, vidrio.precio]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @class Mosquitero {
 *  }
 * @extends Insumo
 * Inserta datos pre cargados de una lista ya definida de Mosquitero.
 */
const tablaMosquitero = async () => {
  // 1. Crear la tabla Mosquitero
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.mosquiteros} (
            ${mosquiteroDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${mosquiteroDB.precio} REAL NOT NULL,
            FOREIGN KEY (${mosquiteroDB.id}) REFERENCES ${Tablas.insumos}(${insumosDB.id}) ON DELETE CASCADE
      );
    `);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.mosquiteros}`
  );

  // Maneja los null
  const count = result ? result.count : 0;

  // 3. Inserción de datos iniciales
  const mosquiterodata: Mosquitero[] = []; // eliminar cuando cree la lista

  if (count === 0 && mosquiterodata?.length > 0) {
    await db.execAsync("BEGIN TRANSACTION");
    try {
      // Insertar en tablas correspondiendes
      for (const mosquitero of mosquiterodata) {
        // 1. Insertar en tabla Insumo
        const resultID = await db.runAsync(
          `INSERT INTO ${Tablas.insumos} (
              ${insumosDB.tipo}
            ) VALUES (?)`,
          [mosquitero.tipo]
        );

        // 2. Insertar en tabla Mosquitero
        await db.runAsync(
          `INSERT INTO ${Tablas.mosquiteros} (
        ${mosquiteroDB.id},
        ${mosquiteroDB.precio}
      ) VALUES (?, ?)`,
          [resultID.lastInsertRowId, mosquitero.precio]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @class KitPerfil {
 * public serie: Serie;
 *  }
 * @extends Insumo
 * Inserta datos pre cargados de una lista ya definida de Perfil.
 */
const tablaKitPerfil = async () => {
  // 1. Crear la tabla kit perfil
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.kit_perfiles} (
            ${kitPerfilesDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${kitPerfilesDB.serie} INTEGER NOT NULL,
            ${kitPerfilesDB.precio} REAL NOT NULL,
            FOREIGN KEY (${kitPerfilesDB.serie}) REFERENCES ${Tablas.series}(${seriesDB.id}),
            FOREIGN KEY (${kitPerfilesDB.id}) REFERENCES ${Tablas.insumos}(${insumosDB.id}) ON DELETE CASCADE
      );
    `);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.kit_perfiles}`
  );

  // Maneja los null
  const count = result ? result.count : 0;

  // 3. Inserción de datos iniciales
  const kitperfilesdata: KitPerfil[] = kitPerfilGenerator(); // eliminar cuando cree la lista

  if (count === 0 && kitperfilesdata?.length > 0) {
    await db.execAsync("BEGIN TRANSACTION");
    try {
      // Insertar en tablas correspondiendes
      for (const kitperfil of kitperfilesdata) {
        // Validación de datos serie
        if (!kitperfil.serie?.id) {
          throw new Error(`Perfil ${kitperfil.tipo} no tiene una serie valida`);
        }

        // 1. Insertar en tabla Insumo
        const resultID = await db.runAsync(
          `INSERT INTO ${Tablas.insumos} (
              ${insumosDB.tipo}
            ) VALUES (?)`,
          [kitperfil.tipo]
        );

        // 2. Insertar en tabla Perfil
        await db.runAsync(
          `INSERT INTO ${Tablas.kit_perfiles} (
              ${kitPerfilesDB.id},
              ${kitPerfilesDB.serie},
              ${kitPerfilesDB.precio}
      ) VALUES (?,?,?)`,
          [resultID.lastInsertRowId, kitperfil.serie.id, kitperfil.precio]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @class Perfil {
 *   public gramosMetro: number;
 *   public serie: Serie;
 *  }
 * @extends Insumo
 * Inserta datos pre cargados de una lista ya definida de Perfil.
 */
const tablaPerfil = async () => {
  // 1. Crear la tabla Perfil
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.perfiles} (
            ${perfilesDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${perfilesDB.gramosMetro} REAL NOT NULL,
            ${perfilesDB.serie} INTEGER NOT NULL,
            FOREIGN KEY (${perfilesDB.serie}) REFERENCES ${Tablas.series}(${seriesDB.id}),
            FOREIGN KEY (${perfilesDB.id}) REFERENCES ${Tablas.insumos}(${insumosDB.id}) ON DELETE CASCADE
      );
    `);

  // 2. Verificar si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    `SELECT COUNT(*) as count FROM ${Tablas.perfiles}`
  );

  // Maneja los null
  const count = result ? result.count : 0;

  // 3. Inserción de datos iniciales
  const perfilesdata: Perfil[] = perfilGenerator(); // eliminar cuando cree la lista

  if (count === 0 && perfilesdata?.length > 0) {
    await db.execAsync("BEGIN TRANSACTION");
    try {
      // Insertar en tablas correspondiendes
      for (const perfil of perfilesdata) {
        // Validación de datos serie
        if (!perfil.serie?.id) {
          throw new Error(`Perfil ${perfil.tipo} no tiene una serie valida`);
        }

        // 1. Insertar en tabla Insumo
        const resultID = await db.runAsync(
          `INSERT INTO ${Tablas.insumos} (
              ${insumosDB.tipo}
            ) VALUES (?)`,
          [perfil.tipo]
        );

        // 2. Insertar en tabla Perfil
        await db.runAsync(
          `INSERT INTO ${Tablas.perfiles} (
              ${perfilesDB.id},
              ${perfilesDB.gramosMetro},
              ${perfilesDB.serie}
      ) VALUES (?,?,?)`,
          [resultID.lastInsertRowId, perfil.gramosMetro, perfil.serie.id]
        );
      }
      await db.execAsync("COMMIT");
    } catch (error) {
      await db.execAsync("ROLLBACK");
      throw error;
    }
  }
};

/**
 * @class Presupuesto {
 *  id: number;
 *  fecha: Date;
 *  precioTotal: number;
 *  cliente: Cliente;
 *  }
 */
const tablaPresupuesto = async () => {
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.presupuestos} (
            ${presupuestosDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${presupuestosDB.fecha} TEXT NOT NULL,
            ${presupuestosDB.precioTotal} REAL NOT NULL,
            ${presupuestosDB.cliente} INTEGER NOT NULL,
            FOREIGN KEY (${presupuestosDB.id}) REFERENCES ${Tablas.clientes}(${clienteDB.id}) ON DELETE CASCADE
      );
    `);
};

/**
 * @class InsumoPresupuesto {
 *  id: number;
 *  subTotal: number;
 *  cantidad: number;
 *  insumo: Insumo;
 *  presupuesto: Presupuesto;
 *  propiedadesExtra: PropiedadesPresupuesto;
 *  }
 * propiedadesExtra es un JSON que guarda propiedades extras que tienen determinados insumos al ser presupuestados, ejemplo el Acabado o dimensiones
 */
const tablaInsumoPresupuesto = async () => {
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.insumoPresupuesto} (
            ${insumoPresupuestoDB.id} INTEGER PRIMARY KEY NOT NULL,
            ${insumoPresupuestoDB.subTotal} REAL NOT NULL,
            ${insumoPresupuestoDB.cantidad} REAL NOT NULL,
            ${insumoPresupuestoDB.insumo} INTEGER NOT NULL,
            ${insumoPresupuestoDB.propiedades_insumos} TEXT NOT NULL,
            ${insumoPresupuestoDB.presupuesto} INTEGER NOT NULL,
            FOREIGN KEY (${insumoPresupuestoDB.insumo}) REFERENCES ${Tablas.insumos}(${insumosDB.id}) ON DELETE RESTRICT,
            FOREIGN KEY (${insumoPresupuestoDB.presupuesto}) REFERENCES ${Tablas.presupuestos}(${presupuestosDB.id}) ON DELETE CASCADE
      );
    `);
};

/**
 * @returns Void elimina todas las tablas
 */
export async function dropTablas() {
  try {
    await db.execAsync("BEGIN TRANSACTION");

    await db.execAsync(`
      DROP TABLE IF EXISTS ${Tablas.insumoPresupuesto};
      DROP TABLE IF EXISTS ${Tablas.presupuestos};
      DROP TABLE IF EXISTS ${Tablas.perfiles};
      DROP TABLE IF EXISTS ${Tablas.mosquiteros};
      DROP TABLE IF EXISTS ${Tablas.vidrios};
      DROP TABLE IF EXISTS ${Tablas.puertas};
      DROP TABLE IF EXISTS ${Tablas.ventana3Hojas};
      DROP TABLE IF EXISTS ${Tablas.ventana2Hojas};
      DROP TABLE IF EXISTS ${Tablas.banderolas};
      DROP TABLE IF EXISTS ${Tablas.aberturas};
      DROP TABLE IF EXISTS ${Tablas.accesorios};
      DROP TABLE IF EXISTS ${Tablas.series};
      DROP TABLE IF EXISTS ${Tablas.cortinas};
      DROP TABLE IF EXISTS ${Tablas.insumos};
      DROP TABLE IF EXISTS ${Tablas.acabados};
      DROP TABLE IF EXISTS ${Tablas.clientes};
      DROP TABLE IF EXISTS ${Tablas.kit_perfiles};
    `);

    await db.execAsync("COMMIT");
    console.log("✅ Todas las tablas eliminadas correctamente");
  } catch (error) {
    await db.execAsync("ROLLBACK");
    console.error("❌ Error al eliminar tablas:", error);
    throw error;
  }
}
