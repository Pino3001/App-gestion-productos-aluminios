import { Insumo } from "./Insumo";
//en bd
export class Vidrio extends Insumo {
  public espesor: number;
  public precio: number;
  constructor(id: number, tipo: string, precio: number, espesor: number) {
    super(id, tipo);
    this.espesor = espesor;
    this.precio = precio;
  }
}
