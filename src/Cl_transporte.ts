import Cl_pasajero from "./Cl_pasajero.js";

export default class Cl_transporte {
  private acMontoTotal: number = 0;
  private cntNormal: number = 0;
  private cntEstudiante: number = 0;

  constructor() {}

  procesarPasajero(p: Cl_pasajero): void {
    this.acMontoTotal += p.montoPagar();
    if (p.tipo === 1) {
      this.cntNormal++;
    } else {
      this.cntEstudiante++;
    }
  }

  totalCobrado(): number {
    return this.acMontoTotal;
  }

  promedioPrecio(): number {
    let totalPasajeros = this.cntNormal + this.cntEstudiante;
    if (totalPasajeros === 0) return 0;
    return this.acMontoTotal / totalPasajeros;
  }

  pasajeroMasFrecuente(): string {
    if (this.cntNormal > this.cntEstudiante) {
      return "Normal";
    } else if (this.cntEstudiante > this.cntNormal) {
      return "Estudiante";
    } else {
      return "Iguales: Normal y Estudiante";
    }
  }
}