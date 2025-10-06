// en db
export abstract class Insumo {
  public id: number;
  public tipo: string;

  constructor(
    id: number,
    tipo: string,
  ) {
    this.id = id;
    this.tipo = tipo;
  }
}
