import Cl_pasajero from "./Cl_pasajero.js";
import Cl_transporte from "./Cl_transporte.js";

const pas1: Cl_pasajero = new Cl_pasajero("Miguel", 1);
const pas2: Cl_pasajero = new Cl_pasajero("Ana", 2);
const pas3: Cl_pasajero = new Cl_pasajero("Mery", 1);
const pas4: Cl_pasajero = new Cl_pasajero("Pedro", 2);

const transporte: Cl_transporte = new Cl_transporte();

transporte.procesarPasajero(pas1);
transporte.procesarPasajero(pas2);
transporte.procesarPasajero(pas3);
transporte.procesarPasajero(pas4);

let salida = document.getElementById("salida");
if (salida) {
  salida.innerHTML = `
    El pasajero con nombre ${pas1.nombre} pagará Bs.${pas1.montoPagar()}<br>
    El pasajero con nombre ${pas2.nombre} pagará Bs.${pas2.montoPagar()}<br>
    El pasajero con nombre ${pas3.nombre} pagará Bs.${pas3.montoPagar()}<br>
    El pasajero con nombre ${pas4.nombre} pagará Bs.${pas4.montoPagar()}<br>
    <br>
    Total cobrado: Bs.${transporte.totalCobrado()}<br>
    Precio promedio que pagan los pasajeros: ${transporte.promedioPrecio()}<br>
    Pasajero más frecuente: ${transporte.pasajeroMasFrecuente()}
  `;
}