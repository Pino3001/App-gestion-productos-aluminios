import { Acabado } from "./Acabado";
import { Insumo } from "./Insumo";
import { Serie } from "./Serie";
// en bd
export class Perfil extends Insumo {
  public gramosMetro: number;
  public serie: Serie;

  constructor(
    id: number,
    tipo: string,
    gramosMetro: number,
    serie: Serie
  ) {
    super(id, tipo);
    this.gramosMetro = gramosMetro;
    this.serie = serie;
  }
}
