import { Insumo } from "./Insumo";
import { Serie } from "./Serie";
// en bd
export class KitPerfil extends Insumo {
  public serie: Serie;
  public precio: number;
  constructor(id: number, tipo: string, serie: Serie, precio: number) {
    super(id, tipo);
    this.serie = serie;
    this.precio = precio;
  }
}
