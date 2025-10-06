import { insumoPresupuestoDB, Tablas } from "../../utils/variables/tiposDB";
import { Insumo } from "./Insumo";
import { PropiedadesPresupuesto } from "../interfaces_presupuesto/PresupuestosInsumos";
import { Presupuesto } from "./Presupuesto";
import { db } from "../singleton/database.instance";
import { databaseService } from "../singleton/database.service";
import { Perfil } from "./Perfil";
import { Vidrio } from "./Vidrio";
import {
  cm_a_m,
  g_a_kg,
  mm2_a_m,
} from "../../utils/variables/constantesGlobales";
import { Cortina } from "./Cortina";
import { Accesorio } from "./Accesorio";
import { TiposAccesorios } from "../tipos/tiposAccesorios";
import { KitPerfil } from "./KitPerfil";
import { Acabado } from "./Acabado";
import { Subtipos_Accesorio_Cort } from "../tipos/subtiposAccesorios";
// en db
export class InsumoPresupuesto {
  public id: number;
  public cantidad: number;
  public insumo: Insumo;
  public propiedadesExtra: PropiedadesPresupuesto;
  public subtotal?: number;
  public presupuesto?: Presupuesto;
  constructor(
    id: number,
    cantidad: number,
    insumo: Insumo,
    propiedadesExtra: PropiedadesPresupuesto,
    presupuesto?: Presupuesto
  ) {
    this.id = id;
    this.cantidad = cantidad;
    this.insumo = insumo;
    this.propiedadesExtra = propiedadesExtra;
    this.presupuesto = presupuesto ?? undefined;
    this.subtotal = this.calcularSubTotal();
  }

  /**
   * @param presupuesto nuevo valor de la propiedad de la clase
   */
  updatePresupuesto(presupuesto: Presupuesto) {
    this.presupuesto = presupuesto;
  }

  set updateID(x: number) {
    this.id = x;
  }

  /**
   * Calcula el subtotal basado en el peso del perfil y el precio del acabado.
   * @returns El subtotal calculado o 0 si el insumo no es un Perfil.
   */
  calcularSubTotal(): number {
    if (this.insumo instanceof Perfil) {
      const x = this.subtotalPerfil();
      this.subtotal = x;
      return x;
    } else if (this.insumo instanceof Vidrio) {
      const x = this.subtotalVidrio();
      this.subtotal = x;
      return x;
    } else if (this.insumo instanceof Cortina) {
      const x = this.subtotalCortina();
      this.subtotal = x;
      return x;
    } else if (this.insumo instanceof Accesorio) {
      if (this.insumo.tipoAccesorio === TiposAccesorios.VENTANA) {
        const x = this.subtotalAccesorioVentana();
        this.subtotal = x;
        return x;
      } else if (this.insumo.tipoAccesorio === TiposAccesorios.CORTINA) {
        const x = this.subtotalAccesorioCortina();
        this.subtotal = x;
        return x;
      }
    } else if (this.insumo instanceof KitPerfil) {
      const x = this.subtotalKit();
      this.subtotal = x;
      return x;
    }
    return 0;
  }

  private subtotalPerfil(): number {
    const p: Perfil = this.insumo as Perfil;
    if (this.propiedadesExtra.tipo === "perfil") {
      const precioAcabado: number = this.propiedadesExtra.precio_acabado;
      if (!precioAcabado || precioAcabado <= 0 || isNaN(precioAcabado)) {
        throw new Error("El precio del acabado debe ser un número positivo");
      }
      const largo = this.propiedadesExtra.largoCM;
      const gramosPerfil = p.gramosMetro * (largo / cm_a_m);
      const pesoKg = gramosPerfil / g_a_kg;
      const res = Math.round(pesoKg * precioAcabado * 100) / 100;
      return res;
    }
    return 0;
  }

  private subtotalVidrio(): number {
    if (this.propiedadesExtra.tipo === "vidrio") {
      const precioM2: number = this.propiedadesExtra.precio_m2;
      if (!precioM2 || precioM2 <= 0 || isNaN(precioM2)) {
        throw new Error("El precio del m2 debe ser un número positivo");
      }
      // Ancho y Alto en mm
      const ancho: number = this.propiedadesExtra.dimensiones[0];
      const alto: number = this.propiedadesExtra.dimensiones[1];
      if (
        !ancho ||
        !alto ||
        ancho <= 0 ||
        alto <= 0 ||
        isNaN(ancho) ||
        isNaN(alto)
      ) {
        throw new Error("Las dimensiones no son correctas");
      }
      // Convertir mm en metros cuadrados
      const area: number = (ancho * alto) / mm2_a_m;
      // Redondear a 2 decimales:
      const res =
        Math.round(this.propiedadesExtra.precio_m2 * area * 100) / 100;
      return res;
    }
    return 0;
  }

  private subtotalCortina(): number {
    if (this.propiedadesExtra.tipo === "cortina") {
      const precioM2: number = this.propiedadesExtra.precio_m2;
      if (!precioM2 || precioM2 <= 0 || isNaN(precioM2)) {
        throw new Error("El precio del m2 debe ser un número positivo");
      }
      // Ancho y Alto en mm
      const ancho: number = this.propiedadesExtra.dimensiones[0];
      const alto: number = this.propiedadesExtra.dimensiones[1];
      if (
        !ancho ||
        !alto ||
        ancho <= 0 ||
        alto <= 0 ||
        isNaN(ancho) ||
        isNaN(alto)
      ) {
        throw new Error("Las dimensiones no son correctas");
      }
      // Convertir mm en metros cuadrados
      let area: number = (ancho * alto) / mm2_a_m;
      if (area < 1.2) {
        area = 1.2;
      }
      // Redondear a 2 decimales:
      const res =
        Math.round(
          this.propiedadesExtra.precio_m2 *
            area *
            this.propiedadesExtra.multiplicador *
            100
        ) / 100;
      return res;
    }
    return 0;
  }

  private subtotalAccesorioVentana(): number {
    if (this.propiedadesExtra.tipo === "accesorio") {
      const a: Accesorio = this.insumo as Accesorio;
      const precioUn: number = a.precio;
      const multipli: number = this.propiedadesExtra.multiplicador;
      if (!multipli || multipli <= 0 || isNaN(multipli)) {
        throw new Error(
          "El precio del multiplicador debe ser un número positivo o mayor a 0"
        );
      }
      const res = Math.round(precioUn * multipli * 100) / 100;
      return res;
    }
    return 0;
  }

  private subtotalAccesorioCortina(): number {
    if (this.propiedadesExtra.tipo === "accesorio") {
      const a: Accesorio = this.insumo as Accesorio;
      const precioUn: number = a.precio;
      const multipli: number = this.propiedadesExtra.multiplicador;
      if (!multipli || multipli <= 0 || isNaN(multipli)) {
        throw new Error(
          "El precio del multiplicador debe ser un número positivo o mayor a 0"
        );
      }
      const res = Math.round(precioUn * multipli * 100) / 100;
      return res;
    }
    return 0;
  }

  private subtotalKit(): number {
    if (this.propiedadesExtra.tipo === "kit") {
      const k: KitPerfil = this.insumo as KitPerfil;
      const precioUn: number = k.precio;
      const res = Math.round(precioUn * 100) / 100;
      return res;
    }
    return 0;
  }

  aImprimir(acabados: Acabado[]): string {
    if (this.insumo instanceof Vidrio) {
      if (this.propiedadesExtra.tipo === "vidrio") {
        const i = this.insumo;
        return (
          i.tipo +
          " " +
          i.espesor +
          " mm " +
          this.propiedadesExtra.dimensiones[0] +
          " x " +
          this.propiedadesExtra.dimensiones[1]
        );
      }
    } else if (this.insumo instanceof Cortina) {
      if (this.propiedadesExtra.tipo === "cortina") {
        const i = this.insumo;
        return (
          "Cortina " +
          i.tipo +
          " " +
          i.tipoCortina +
          " " +
          this.propiedadesExtra.dimensiones[0] +
          " x " +
          this.propiedadesExtra.dimensiones[1] +
          " mm"
        );
      }
    } else if (this.insumo instanceof Perfil) {
      const i = this.insumo;
      if (this.propiedadesExtra.tipo === "perfil") {
        const a_id = this.propiedadesExtra.acabado_id;
        const acabado = acabados.find((a) => a.id === a_id);
        return (
          "Perfil " +
          i.tipo +
          " Serie " +
          i.serie.nombre +
          " Color " +
          (acabado?.nombre || "") +
          " " +
          this.propiedadesExtra.largoCM +
          " cm"
        );
      }
    } else if (this.insumo instanceof Accesorio) {
      const i = this.insumo;
      if (i.tipoAccesorio === "Ventana") {
        return i.tipo;
      } else if (i.tipoAccesorio === "Cortina") {
        return i.tipo + " Cortina ";
      }
    } else if (this.insumo instanceof KitPerfil) {
      const i = this.insumo;
      if (this.propiedadesExtra.tipo === "kit") {
        const a_id = this.propiedadesExtra.acabado_id;
        const acabado = acabados.find((a) => a.id === a_id);
        return "Kit " + i.tipo + " Serie " + i.serie.nombre;
      }
    }
    return "";
  }
  /**
   * Hace un insert en la db
   * @returns Void
   */
  async insertDB() {
    try {
      if (!this.presupuesto)
        throw new Error("Presupuesto es requerido para insertar en DB"); // Presupuesto puede ser null en la clase pero no en la tabla.

      if (!this.subtotal)
        throw new Error("Subtotal es requerido para insertar en DB");

      await db.runAsync(
        `INSERT INTO ${Tablas.insumoPresupuesto} (
            ${insumoPresupuestoDB.subTotal},
            ${insumoPresupuestoDB.cantidad},
            ${insumoPresupuestoDB.insumo},
            ${insumoPresupuestoDB.propiedades_insumos},
            ${insumoPresupuestoDB.presupuesto}
          ) VALUES (?, ?, ?, ?, ?)`,
        [
          this.subtotal,
          this.cantidad,
          this.insumo.id,
          JSON.stringify(this.propiedadesExtra),
          this.presupuesto.id,
        ]
      );

      databaseService.notifyUpdate();
      console.log("✅ 3. Notificación enviada");

      return { success: true, message: `${this.insumo.tipo} insertado` };
    } catch (error) {
      console.error("Error insertando Insumo Presupuesto:", error);
      return { success: false, error };
    }
  }

  /*   static async fromDB(id: number): Promise<InsumoPresupuesto> {
  const row = await db.getAllAsync(
    `SELECT * FROM ${Tablas.insumoPresupuesto} WHERE id = ?`,
    [id]
  );

  if (!row) throw new Error("InsumoPresupuesto no encontrado");

  const insumo = await Insumo.fromDB(row.insumo);
  const presupuesto = await Presupuesto.fromDB(row.presupuesto);
  const propiedades = JSON.parse(row.propiedades_insumos);

  return new InsumoPresupuesto(
    row.id,
    row.subtotal,
    row.cantidad,
    insumo,
    propiedades,
    presupuesto
  );
} */
}
