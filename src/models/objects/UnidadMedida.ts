// en db
export class UnidadMedida {
  public id: number;
  public tipo: string;
  public afix: string;
  constructor(id: number, tipo: string, afix: string) {
    this.id = id;
    this.tipo = tipo;
    this.afix = afix;
  }
}
