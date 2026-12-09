alert("¡Bienvenido a la venta de entradas para Linkin Park!");

const precioEntrada = 50000;
const cargoServicio = 300;

const nombre = prompt("¿Cómo te llamás?");
const show = prompt("¿Para qué show querés entradas? Ejemplo: Linkin Park");
const cantidad = parseInt(prompt("¿Cuántas entradas querés comprar?"), 10);

const subtotal = cantidad * precioEntrada;
let total = subtotal;
total = total + cargoServicio;

console.log("Comprador: " + nombre);
console.log("Show: " + show);
console.log("Cantidad de entradas: " + cantidad);
console.log("Subtotal: $" + subtotal);
console.log("Cargo de servicio: $" + cargoServicio);
console.log("Total a pagar: $" + total + " ARS");