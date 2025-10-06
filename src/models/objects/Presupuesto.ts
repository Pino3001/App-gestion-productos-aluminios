import { presupuestosDB, Tablas } from "../../utils/variables/tiposDB";
import { Cliente } from "./Cliente";
import { InsumoPresupuesto } from "./InsumoPresupuesto";
import { db } from "../singleton/database.instance";
import { databaseService } from "../singleton/database.service";
// en db
export class Presupuesto {
  public id: number;
  public fecha: Date;
  public precioTotal: number;
  public cliente: Cliente;
  public items?: InsumoPresupuesto[];

  constructor(
    id: number,
    fecha: Date,
    precioTotal: number,
    cliente: Cliente,
    items?: InsumoPresupuesto[]
  ) {
    this.id = id;
    this.fecha = fecha;
    this.precioTotal = precioTotal;
    this.cliente = cliente;
    this.items = items ?? undefined;
  }

  /**
   * 
   * @param idNuevo nuevo valor de la propiedad de la clase
   */
  updateID = (idNuevo: number) => {
    this.id = idNuevo;
  };

  set setItems(items: InsumoPresupuesto[]){
    this.items = items;
  }

  set setPrecioTotal(valor: number) {
    this.precioTotal = valor;
  }
  /**
   * Hace un insert en la db
   * @returns Void
   */
  async insertDB(): Promise<this | null> {
    try {
      
      if (!this.cliente) throw new Error("No hay un cliente ingresado");
      new Error("Cliente es requerido para insertar"); // Presupuesto puede ser null en la clase pero no en la tabla.

      const result = await db.runAsync(
        `INSERT INTO ${Tablas.presupuestos} (
            ${presupuestosDB.fecha},
            ${presupuestosDB.precioTotal},
            ${presupuestosDB.cliente}
            ) VALUES (?, ?, ?)`,
        [this.fecha.toISOString(), this.precioTotal, this.cliente.id]
      );
      const resultID = result.lastInsertRowId;
      this.updateID(resultID);


      databaseService.notifyUpdate();
      console.log("✅ 3. Notificación enviada");

      return this;
    } catch (error) {
      console.error("Error insertando Presupuesto:", error);
      return null;
    }
  }

  calcularTotal(): number {
    return 0;
  }
}
