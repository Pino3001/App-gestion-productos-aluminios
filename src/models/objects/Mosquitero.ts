import { Insumo } from "./Insumo";
// en db
export class Mosquitero extends Insumo {
  public precio: number;
  constructor(id: number, tipo: string, precio: number) {
    super(id, tipo);
    this.precio = precio;
  }
}
