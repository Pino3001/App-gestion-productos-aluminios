import { SubtipoAccesorio } from "../tipos/subtiposAccesorios";
import { TipoAccesorio } from "../tipos/tiposAccesorios";
import { Insumo } from "./Insumo";
// en db
export class Accesorio extends Insumo {
  public tipoAccesorio: TipoAccesorio;
  public precio: number;
  public subtipoAccesorio: SubtipoAccesorio;

  constructor(
    id: number,
    tipo: string,
    tipoAccesorio: TipoAccesorio,
    precio: number,
    subtipoAccesorio: SubtipoAccesorio

  ) {
    super(id, tipo);
    this.precio = precio;
    this.tipoAccesorio = tipoAccesorio;
    this.subtipoAccesorio = subtipoAccesorio;
  }
}
