export default class Cl_transporte {
    acMontoTotal = 0;
    cntNormal = 0;
    cntEstudiante = 0;
    constructor() { }
    procesarPasajero(p) {
        this.acMontoTotal += p.montoPagar();
        if (p.tipo === 1) {
            this.cntNormal++;
        }
        else {
            this.cntEstudiante++;
        }
    }
    totalCobrado() {
        return this.acMontoTotal;
    }
    promedioPrecio() {
        let totalPasajeros = this.cntNormal + this.cntEstudiante;
        if (totalPasajeros === 0)
            return 0;
        return this.acMontoTotal / totalPasajeros;
    }
    pasajeroMasFrecuente() {
        if (this.cntNormal > this.cntEstudiante) {
            return "Normal";
        }
        else if (this.cntEstudiante > this.cntNormal) {
            return "Estudiante";
        }
        else {
            return "Iguales: Normal y Estudiante";
        }
    }
}
