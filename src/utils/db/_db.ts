import { DATABASE_VERSION, db_version, Tablas } from "../variables/tiposDB";
import inicializarTablas from "./tablas";
import { BDState } from "../context/DBcontext";
import {
  getAcabado,
  getAccesorios,
  getCliente,
  getCortinas,
  getKitPerfiles,
  getMosquitero,
  getPerfiles,
  getSeries,
  getVidrio,
} from "./oper_db";
import { db } from "../../models/singleton/database.instance";
import { generarUnidadesMedidaDePrueba } from "../scripts/scriptsInsertDB";

/**
 * Variable con las funciones para actualizar la base de datos.
 */
const migrations: Record<number, () => Promise<void>> = {
  1: async () => {
    // Migración inicial
  },
};

/**
 * @param db Instancia de la db proveniente del contexto
 * Funcion que inicializa la base de datos.
 * @returns Promise<BDState> Retorna los datos mas importantes para la creacion de presupuestos. BDState
 * export interface BDState {
  acabados: Acabado[];
  series: Serie[];
  clientes: Cliente[];
  accesorios: Accesorios[];
  cortinas: Cortina[];
  mosquiteros: Mosquitero[];
  vidrios: Vidrio[];
  perfiles: Perfil[];
}
 */
export async function initializeDatabase(): Promise<BDState> {
  try {
    // 1. Setup inicial
    await createVersionTable();
    const currentVersion = await getCurrentVersion();

    // 2. Migraciones
    if (currentVersion < DATABASE_VERSION) {
      await runMigrations(currentVersion, DATABASE_VERSION);
    }
    // 3. Crear tablas si no existen
    await inicializarTablas();
    // 4. Cargar todos los datos necesarios
    const series = await getSeries();
    const unidadesMedidas = await generarUnidadesMedidaDePrueba();
    const [cortinas, mosquiteros, vidrios, accesorios, acabados, perfiles, kitPerfiles] =
      await Promise.all([
        getCortinas(),
        getMosquitero(),
        getVidrio(),
        getAccesorios(series),
        getAcabado(),
        getPerfiles(series),
        getKitPerfiles(series)
      ]);

    // Cargar datos independientes
    const clientes = await getCliente();

    // 5. Retornar el estado completo
    return {
      acabados,
      series,
      clientes,
      accesorios,
      cortinas,
      mosquiteros,
      vidrios,
      perfiles,
      unidadesMedidas,
      kitPerfiles
    };
  } catch (error) {
    console.error("Database initialization failed:", error);
    throw error;
  } finally {
    console.log("La base de datos fue creada correctamente");
  }
}

/**
 * Funcion para manejar la creacion de la tabla de version.
 * Si no existe la tabla crea una e inserta la primera vercion.
 */
async function createVersionTable() {
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS ${Tablas.db_version} (
            ${db_version.version} INTEGER PRIMARY KEY NOT NULL,
            ${db_version.updated_at} TEXT NOT NULL
        );
    `);

  // Verificar si ya existe una versión registrada
  const versionResult = await db.getFirstAsync<{ version: number }>(
    `SELECT version FROM ${Tablas.db_version} LIMIT 1`
  );

  if (!versionResult) {
    // Insertar versión inicial
    await db.runAsync(
      `INSERT INTO ${Tablas.db_version} (${db_version.version}, ${db_version.updated_at}) VALUES (1, datetime('now'))`
    );
  }
}

/**
 * Funcion para obtener el estado actual de la base de datos.
 * @returns Retorna el estado de la base de datos. (Numero de version)
 */
async function getCurrentVersion(): Promise<number> {
  const result = await db.getFirstAsync<{ version: number }>(
    `SELECT version FROM ${Tablas.db_version} LIMIT 1`
  );
  return result?.version ?? 0;
}

/**
 * Funcion para realizar migraciones en la db.
 * @param currentVersion - Version actual de la base de datos.
 * @param targetVersion - Version objetivo de la base de datos.
 */
async function runMigrations(currentVersion: number, targetVersion: number) {
  console.log(`Realizando migracion de ${currentVersion} a ${targetVersion}`);

  for (let version = currentVersion + 1; version <= targetVersion; version++) {
    // Recorre las versiones desde la actual hasta la objetivo y realiza las migraciones.
    const migrationFunction = migrations[version];
    if (!migrationFunction) {
      throw new Error(
        `La migracion para la version ${version} no fue encontrada`
      );
    }

    try {
      await db.withTransactionAsync(async () => {
        console.log(`Migrando a la version ${version}`);
        await migrationFunction();
        await updateDbVersion(version);
      });
    } catch (error) {
      console.error(`La migracion a ${version} fallo:`, error);
      throw error;
    }
  }
}

/**
 * Funcion para actualizar la version de la base de datos.
 * @param version - Nueva version de la base de datos.
 */
async function updateDbVersion(version: number) {
  await db.runAsync(
    `UPDATE ${Tablas.db_version} SET ${db_version.version}  = ?, ${db_version.updated_at} = datetime('now')`,
    [version]
  );
}
