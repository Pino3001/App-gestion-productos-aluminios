import { databaseService } from "../singleton/database.service";
import { db } from "../singleton/database.instance";
import { clienteDB, Tablas } from "../../utils/variables/tiposDB";

//en db
export class Cliente {
  public id: number;
  public nombre: string;
  public direccion?: string;
  public contacto?: string;
  public rut?: string;
  constructor(
    id: number,
    nombre: string,
    direccion?: string,
    contacto?: string,
    rut?: string
  ) {
    this.id = id;
    this.nombre = nombre;
    this.direccion = direccion ?? undefined;
    this.contacto = contacto ?? undefined;
    this.rut = rut ?? undefined;
  }

  /**
   * Hace un insert en la db
   * @returns Void
   */
  async insertDB() {
    try {
      // 1. Insertar el cliente
      const result = await db.runAsync(
        `INSERT INTO ${Tablas.clientes} (
          ${clienteDB.nombre},
          ${clienteDB.direccion},
          ${clienteDB.contacto},
          ${clienteDB.rut}
        ) VALUES (?, ?, ?, ?)`,
        [
          this.nombre,
          this.direccion || null,
          this.contacto || null,
          this.rut || null,
        ]
      );

      // 2. Obtener el ID generado (esto depende de tu implementación de db.runAsync)
      const insertedId = result.lastInsertRowId;

      // 3. Actualizar el ID del cliente actual
      this.id = insertedId;

      databaseService.notifyUpdate();
      console.log("✅ Cliente insertado con ID:", this.id);

      // 4. Devolver la instancia actualizada del cliente (this)
      return this;
    } catch (error) {
      console.error("Error insertando cliente:", error);
      throw error;
    }
  }
}
