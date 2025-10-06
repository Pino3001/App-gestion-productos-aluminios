import { TipoCortina } from "../tipos/tiposCortina";
import { Insumo } from "./Insumo";
// en db
export class Cortina extends Insumo {
  public tipoCortina: TipoCortina;
  public precio: number;
  constructor(
    id: number,
    tipo: string,
    precio: number,
    tipoCortina: TipoCortina
  ) {
    super(id, tipo);
    this.precio = precio;
    this.tipoCortina = tipoCortina;
  }
}
