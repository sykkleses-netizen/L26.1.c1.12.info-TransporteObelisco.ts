export default class Cl_pasajero {
  private _nombre: string = "";
  private _tipo: number = 0;

  constructor(nombre: string, tipo: number) {
    this.nombre = nombre;
    this.tipo = tipo;
  }

  set nombre(n: string) {
    this._nombre = n;
  }
  get nombre(): string {
    return this._nombre;
  }

  set tipo(t: number) {
    this._tipo = +t;
  }
  get tipo(): number {
    return this._tipo;
  }

  montoPagar(): number {
    if (this._tipo === 1) {
      return 1000;
    } else {
      return 500;
    }
  }
}