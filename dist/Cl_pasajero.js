export default class Cl_pasajero {
    _nombre = "";
    _tipo = 0;
    constructor(nombre, tipo) {
        this.nombre = nombre;
        this.tipo = tipo;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set tipo(t) {
        this._tipo = +t;
    }
    get tipo() {
        return this._tipo;
    }
    montoPagar() {
        if (this._tipo === 1) {
            return 1000;
        }
        else {
            return 500;
        }
    }
}
