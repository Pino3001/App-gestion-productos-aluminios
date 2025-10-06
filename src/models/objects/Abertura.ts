import { Acabado } from "./Acabado";
import { Componente } from "../Componente";
import { Insumo } from "./Insumo";
import { Serie } from "./Serie";
// en bd
export abstract class Abertura extends Insumo implements Componente {
  protected dimenciones: string;
  protected serie: Serie;
  protected precio: number;

  constructor(
    id: number,
    tipo: string,
    dimenciones: string,
    serie: Serie,
    precio: number
  ) {
    super(id, tipo);
    this.dimenciones = dimenciones;
    this.serie = serie;
    this.precio = precio;
  }

  abstract calcularCosto(): number;
}
