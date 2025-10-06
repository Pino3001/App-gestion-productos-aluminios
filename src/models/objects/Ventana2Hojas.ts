import { Abertura } from "./Abertura";
import { Acabado } from "./Acabado";
import { Serie } from "./Serie";
// en db
export class Ventana2Hojas extends Abertura {
  constructor(
    id: number,
    tipo: string,
    precio: number,
    dimenciones: string,
    serie: Serie
  ) {
    super(id, tipo, dimenciones, serie, precio);
  }
  calcularCosto(): number {
    // Implementación específica para ventana de 2 hojas
    return 0; // Reemplazar con cálculo real
  }
}
