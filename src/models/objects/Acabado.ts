// en db
export class Acabado {
  public id: number;
  public nombre: string;
  public precio: number;
  public precio_sq: number;

  constructor(id: number, nombre: string, precio: number, precio_sq: number) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.precio_sq = precio_sq;
  }
}
