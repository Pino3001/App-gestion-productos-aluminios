import React, {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from "react";
import { Acabado } from "../../models/objects/Acabado";
import { Serie } from "../../models/objects/Serie";
import { Cliente } from "../../models/objects/Cliente";
import { Accesorio } from "../../models/objects/Accesorio";
import { Cortina } from "../../models/objects/Cortina";
import { Mosquitero } from "../../models/objects/Mosquitero";
import { Vidrio } from "../../models/objects/Vidrio";
import { Perfil } from "../../models/objects/Perfil";
import { UnidadMedida } from "../../models/objects/UnidadMedida";
import { initializeDatabase } from "../db/_db";
import { databaseService } from "../../models/singleton/database.service";
import { KitPerfil } from "../../models/objects/KitPerfil";
import { Presupuesto } from "../../models/objects/Presupuesto";
import { PresupuestoDBType } from "../variables/tiposDB";
import { getPresupuestos } from "../db/oper_db";

interface BDContextType {
  stateBD: BDState;
  presupuestosUltimaAct: Date;
  obtenerPresupuestos: () => Promise<Presupuesto[]>;
  //setStateBD: React.Dispatch<React.SetStateAction<BDState>>;
}

interface BDProviderProps {
  children: ReactNode;
}

export const BDContext = createContext<BDContextType>({
  stateBD: {
    acabados: [],
    series: [],
    clientes: [],
    accesorios: [],
    cortinas: [],
    mosquiteros: [],
    vidrios: [],
    perfiles: [],
    unidadesMedidas: [],
    kitPerfiles: [],
  },
  presupuestosUltimaAct: new Date(),
  obtenerPresupuestos: async () => {
    throw new Error("obtenerPresupuestos not implemented");
  },
});

export interface BDState {
  acabados: Acabado[];
  series: Serie[];
  clientes: Cliente[];
  accesorios: Accesorio[];
  cortinas: Cortina[];
  mosquiteros: Mosquitero[];
  vidrios: Vidrio[];
  perfiles: Perfil[];
  unidadesMedidas: UnidadMedida[];
  kitPerfiles: KitPerfil[];
}

export const BDProvider: React.FC<BDProviderProps> = ({ children }) => {
  const [presupuestosUltimaAct, setPresupuestosUltimaAct] = useState(
    new Date()
  );
  const [stateBD, setStateBD] = useState<BDState>({
    acabados: [],
    series: [],
    clientes: [],
    accesorios: [],
    cortinas: [],
    mosquiteros: [],
    vidrios: [],
    perfiles: [],
    unidadesMedidas: [],
    kitPerfiles: [],
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        // Inicializar todas las tablas
        const initializedState = await initializeDatabase();
        setStateBD(initializedState);
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };
    loadData();

    console.log("🔄 Registrando callback en DatabaseService...");
    const handleUpdate = () => {
      console.log(
        "🔥 Callback ejecutado! Actualizando presupuestosUltimaAct..."
      );
      setPresupuestosUltimaAct(new Date());
    };

    const unsubscribe = databaseService.registerCallback(handleUpdate);
    return unsubscribe;
  }, [presupuestosUltimaAct]);

  const obtenerPresupuestos = async (): Promise<Presupuesto[]> => {
    return await getPresupuestos();
    // Devuelve el presupuesto ya actualizado
  };

  return (
    <BDContext.Provider
      value={{
        stateBD,
        presupuestosUltimaAct,
        obtenerPresupuestos,
        /* setStateBD */
      }}
    >
      {children}
    </BDContext.Provider>
  );
};

export const useBD = () => {
  const context = useContext(BDContext);
  if (context === undefined) {
    throw new Error("useBD must be used within a BDProvider");
  }
  return context;
};
