import { Cortina } from "../../models/objects/Cortina";
import {
  acabadoDB,
  AcabadoDBType,
  accesoriosDB,
  AccesoriosDBType,
  clienteDB,
  ClienteDBType,
  CortinaDBType,
  cortinasDB,
  InsumoPresupuestoDBType,
  insumosDB,
  KitPerfilDBType,
  kitPerfilesDB,
  mosquiteroDB,
  MosquiteroDBType,
  PerfilDBType,
  perfilesDB,
  PresupuestoDBType,
  presupuestosDB,
  SerieDBType,
  seriesDB,
  Tablas,
  vidrioDB,
  VidrioDBType,
} from "../variables/tiposDB";
import { Mosquitero } from "../../models/objects/Mosquitero";
import { Vidrio } from "../../models/objects/Vidrio";
import { Accesorio } from "../../models/objects/Accesorio";
import { Serie } from "../../models/objects/Serie";
import { Acabado } from "../../models/objects/Acabado";
import { Cliente } from "../../models/objects/Cliente";
import { Perfil } from "../../models/objects/Perfil";
import { db } from "../../models/singleton/database.instance";
import { parseTipoCortina } from "../../models/tipos/tiposCortina";
import { parseTipoAccesorio } from "../../models/tipos/tiposAccesorios";
import { KitPerfil } from "../../models/objects/KitPerfil";
import { parseSubtipoAccesorio } from "../../models/tipos/subtiposAccesorios";
import { Presupuesto } from "../../models/objects/Presupuesto";

/**
 * @returns Promise<Serie[]> Promesa de una lista de Series
 */
export const getSeries = async (): Promise<Serie[]> => {
  try {
    // 1. Obtener datos básicos de Serie
    const seriesdata = await db.getAllAsync<SerieDBType>(`
    SELECT s.${seriesDB.id}, s.${seriesDB.nombre} FROM ${Tablas.series} AS s
  `);

    if (seriesdata.length === 0) return [];
    // 2. Construir objetos Serie
    return seriesdata.map((serieData) => {
      return new Serie(serieData[seriesDB.id], serieData[seriesDB.nombre]);
    });
  } catch (error) {
    console.log("Error en getSeries: ", error);
    return [];
  }
};

/**
 * @returns Promise<Acabado[]> Promesa de una lista de Acabado
 */
export const getAcabado = async (): Promise<Acabado[]> => {
  try {
    const acabadodata = await db.getAllAsync<AcabadoDBType>(`
    SELECT 
      a.${acabadoDB.id},
      a.${acabadoDB.nombre},
      a.${acabadoDB.precio},
      a.${acabadoDB.precio_sq}
    FROM ${Tablas.acabados} AS a
  `);

    if (acabadodata.length === 0) return [];

    // 3. Construir objetos Cortina
    return acabadodata
      .map((acabadoData) => {
        return new Acabado(
          acabadoData[acabadoDB.id],
          acabadoData[acabadoDB.nombre],
          acabadoData[acabadoDB.precio],
          acabadoData[acabadoDB.precio_sq]
        );
      })
      .filter(Boolean) as Acabado[]; // Filtramos posibles nulls
  } catch (error) {
    console.log("Error en getAcabado: ", error);
    return [];
  }
};

/**
 * @returns Promise<Cortina[]>  Promesa de una Lista de cortinas
 */
export const getCortinas = async (): Promise<Cortina[]> => {
  try {
    // 1. Obtener datos básicos de cortinas
    const cortinasData = await db.getAllAsync<CortinaDBType>(`
    SELECT 
      i.${insumosDB.id},
      i.${insumosDB.tipo},
      c.${cortinasDB.tipoCortina},
      c.${cortinasDB.precio}
    FROM ${Tablas.insumos} AS i
    INNER JOIN ${Tablas.cortinas} AS c ON i.${insumosDB.id} = c.${cortinasDB.id}
  `);
    if (cortinasData.length === 0) return [];

    // 3. Construir objetos Cortina
    return cortinasData
      .map((cortinaData) => {
        return new Cortina(
          cortinaData[insumosDB.id],
          cortinaData[insumosDB.tipo],
          cortinaData[cortinasDB.precio],
          parseTipoCortina(cortinaData[cortinasDB.tipoCortina])
        );
      })
      .filter(Boolean) as Cortina[]; // Filtramos posibles nulls
  } catch (error) {
    console.log("Error en getCortinas: ", error);
    return [];
  }
};

/**
 * @returns Promise<Mosquitero[]> Promesa de una lista de Mosquitero
 */
export const getMosquitero = async (): Promise<Mosquitero[]> => {
  try {
    // 1. Obtener datos básicos de Mosquitero
    const mosquiterodata = await db.getAllAsync<MosquiteroDBType>(`
    SELECT 
      i.${insumosDB.id},
      i.${insumosDB.tipo}, 
      m.${mosquiteroDB.precio}
    FROM ${Tablas.insumos} AS i
    INNER JOIN ${Tablas.mosquiteros} AS m ON i.${insumosDB.id} = m.${mosquiteroDB.id}
  `);
    if (mosquiterodata.length === 0) return [];

    // 3. Construir objetos Mosquitero
    return mosquiterodata
      .map((mosquiteroData) => {
        return new Mosquitero(
          mosquiteroData[insumosDB.id],
          mosquiteroData[insumosDB.tipo],
          mosquiteroData[mosquiteroDB.precio]
        );
      })
      .filter(Boolean) as Mosquitero[]; // Filtramos posibles nulls
  } catch (error) {
    console.log("Error en getMosquitero: ", error);
    return [];
  }
};

/**
 * @returns Promise<Vidrio[]> Promesa de una lista de Vidrios
 */
export const getVidrio = async (): Promise<Vidrio[]> => {
  try {
    // 1. Obtener datos básicos de Vidrio
    const vidriodata = await db.getAllAsync<VidrioDBType>(`
    SELECT 
      i.${insumosDB.id},
      i.${insumosDB.tipo},
      v.${vidrioDB.espesor},
      v.${vidrioDB.precio}
    FROM ${Tablas.insumos} AS i
    INNER JOIN ${Tablas.vidrios} AS v ON i.${insumosDB.id} = v.${vidrioDB.id}
  `);

    if (vidriodata.length === 0) return [];

    // 3. Construir objetos Vidrio
    return vidriodata
      .map((vidrioData) => {
        return new Vidrio(
          vidrioData[insumosDB.id],
          vidrioData[insumosDB.tipo],
          vidrioData[vidrioDB.precio],
          vidrioData[vidrioDB.espesor]
        );
      })
      .filter(Boolean) as Vidrio[]; // Filtramos posibles nulls
  } catch (error) {
    console.log("Error en getVidrio: ", error);
    return [];
  }
};

/**
 * @param series Lista de Series instanciadas para crear relacion con la clase
 * @returns Promise<Accesorio[]> Promesa de una lista de Accesorio
 */
export const getAccesorios = async (series: Serie[]): Promise<Accesorio[]> => {
  try {
    // 1. Obtener datos básicos de Accesorio
    const accesoriosdata = await db.getAllAsync<AccesoriosDBType>(`
    SELECT 
      i.${insumosDB.id},
      i.${insumosDB.tipo},
      a.${accesoriosDB.tipoAccesorio},
      a.${accesoriosDB.precio},
      a.${accesoriosDB.subtipoAccesorio}
    FROM ${Tablas.insumos} AS i
    INNER JOIN ${Tablas.accesorios} AS a ON i.${insumosDB.id} = a.${accesoriosDB.id}
  `);

    if (accesoriosdata.length === 0) return [];

    // 2.1. Convertir array de Series a Map para acceso rápido
    const seriesMap = new Map(series.map((sr) => [sr.id, sr]));

    // 3. Construir objetos Accesorio
    return accesoriosdata
      .map((accesorioData) => {
        return new Accesorio(
          accesorioData[insumosDB.id],
          accesorioData[insumosDB.tipo],
          parseTipoAccesorio(accesorioData[accesoriosDB.tipoAccesorio]),
          accesorioData[accesoriosDB.precio],
          parseSubtipoAccesorio(accesorioData[accesoriosDB.subtipoAccesorio])
        );
      })
      .filter(Boolean) as Accesorio[]; // Filtramos posibles nulls
  } catch (error) {
    console.log("Error en getAccesorios: ", error);
    return [];
  }
};

/**
 * @returns Promise<Cliente[]> Promesa de una lista de Cliente
 */
export const getCliente = async (): Promise<Cliente[]> => {
  try {
    // 1. Obtener datos básicos de Cliente
    const clientedata = await db.getAllAsync<ClienteDBType>(`
    SELECT 
      c.${clienteDB.id},
      c.${clienteDB.nombre},
      c.${clienteDB.direccion},
      c.${clienteDB.contacto}
    FROM ${Tablas.clientes} AS c
  `);

    if (clientedata.length === 0) return [];
    // 2. Construir objetos Cliente
    return clientedata.map((clienteData) => {
      return new Cliente(
        clienteData[clienteDB.id],
        clienteData[clienteDB.nombre],
        clienteData[clienteDB.direccion],
        clienteData[clienteDB.contacto]
      );
    });
  } catch (error) {
    console.log("Error en getCliente: ", error);
    return [];
  }
};

/**
 * @param series Lista de Series instanciadas para crear relacion con la clase
 * @returns Promise<Perfil[]> Promesa de una lista de Perfil
 */
export const getPerfiles = async (series: Serie[]): Promise<Perfil[]> => {
  try {
    // 1. Obtener datos básicos de Perfil
    const perfilesData = await db.getAllAsync<PerfilDBType>(`
      SELECT 
        i.${insumosDB.id},
        i.${insumosDB.tipo},
        p.${perfilesDB.gramosMetro},
        p.${perfilesDB.serie}
      FROM ${Tablas.insumos} AS i
      INNER JOIN ${Tablas.perfiles} AS p ON i.${insumosDB.id} = p.${perfilesDB.id}
    `);

    if (perfilesData.length === 0) return [];

    const seriesMap = new Map(series.map((s) => [s.id, s]));

    // 3. Construir objetos Perfil
    return perfilesData
      .map((perfilData) => {
        const serie = seriesMap.get(perfilData[perfilesDB.serie]);

        if (!serie) {
          console.warn(
            `Datos faltantes para perfil ${perfilData.id}: 
          Serie: ${!serie ? perfilData[perfilesDB.serie] : "OK"}`
          );
          return null;
        }

        return new Perfil(
          perfilData[insumosDB.id],
          perfilData[insumosDB.tipo],
          perfilData[perfilesDB.gramosMetro],
          serie
        );
      })
      .filter(Boolean) as Perfil[];
  } catch (error) {
    console.error("Error en getPerfiles:", error);
    return [];
  }
};

/**
 * @param series Lista de Series instanciadas para crear relacion con la clase
 * @returns Promise<KitPerfil[]> Promesa de una lista de KitPerfil
 */
export const getKitPerfiles = async (series: Serie[]): Promise<KitPerfil[]> => {
  try {
    // 1. Obtener datos básicos de KitPerfil
    const kitData = await db.getAllAsync<KitPerfilDBType>(`
      SELECT 
        i.${insumosDB.id},
        i.${insumosDB.tipo},
        k.${kitPerfilesDB.serie},
        k.${kitPerfilesDB.precio}
      FROM ${Tablas.insumos} AS i
      INNER JOIN ${Tablas.kit_perfiles} AS k ON i.${insumosDB.id} = k.${kitPerfilesDB.id}
    `);

    if (kitData.length === 0) return [];

    const seriesMap = new Map(series.map((s) => [s.id, s]));

    // 3. Construir objetos KitPerfil
    return kitData
      .map((kitData) => {
        const serie = seriesMap.get(kitData[kitPerfilesDB.serie]);

        if (!serie) {
          console.warn(
            `Datos faltantes para perfil ${kitData.id}: 
          Serie: ${!serie ? kitData[kitPerfilesDB.serie] : "OK"}`
          );
          return null;
        }

        return new KitPerfil(
          kitData[insumosDB.id],
          kitData[insumosDB.tipo],
          serie,
          kitData[kitPerfilesDB.precio]
        );
      })
      .filter(Boolean) as KitPerfil[];
  } catch (error) {
    console.error("Error en getKitPerfiles:", error);
    return [];
  }
};

// funcion provisoria

export const getPresupuestos = async (): Promise<Presupuesto[]> => {
  try {
    // 1. Obtener datos en paralelo
    const [presupuestosData, clientesData] = await Promise.all([
      db.getAllAsync<PresupuestoDBType>(`SELECT * FROM ${Tablas.presupuestos}`),
      db.getAllAsync<ClienteDBType>(`SELECT * FROM ${Tablas.clientes}`),
    ]);

    // 2. Crear mapa de clientes CORREGIDO (instancias reales de Cliente)
    const mapaClientes = new Map<number, Cliente>();
    
    clientesData.forEach(clienteData => {
      mapaClientes.set(
        clienteData[clienteDB.id],
        new Cliente(
          clienteData[clienteDB.id],
          clienteData[clienteDB.nombre],
          clienteData[clienteDB.direccion] || undefined, 
          clienteData[clienteDB.contacto] || undefined,  
          clienteData[clienteDB.rut] || undefined       
        )
      );
    });


    // 3. Transformar presupuestos
    return presupuestosData.map(presupuestoData => {
      const clienteId = presupuestoData[presupuestosDB.cliente];
      const cliente = mapaClientes.get(clienteId);
      
      if (!cliente) {
        console.warn(`Cliente ${clienteId} no encontrado para presupuesto ${presupuestoData[presupuestosDB.id]}`);
        return null; 
      }

      return new Presupuesto(
        presupuestoData[presupuestosDB.id],
        new Date(presupuestoData[presupuestosDB.fecha]),
        presupuestoData[presupuestosDB.precioTotal],
        cliente,
        undefined
      );
    }).filter(Boolean) as Presupuesto[];
    
  } catch (error) {
    console.error('Error al generar presupuestos:', error);
    return [];
  }
};