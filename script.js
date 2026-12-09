const producto = "Café";
const precio = 3;
const unidades = 4;

const total = precio * unidades;
console.log(
  "Pedido: " + unidades + " " + producto + ", total: " + total + " euros.",
);

let gastos;

if (total >= 10) {
  gastos = 0;
  console.log("Gastos de envío gratuitos a partir de los 10 euros.");
} else {
  gastos = 2;
  console.log("Gastos de envío: 2 euros.");
}

const totalFinal = gastos + total;

console.log("Precio total del pedido: " + totalFinal + " euros.");

const parrafo = document.getElementById("resultado");
console.log(parrafo);

parrafo.textContent = "Total del pedido: " + totalFinal + " euros.";

const boton = document.getElementById("ocultar-carta");
boton.addEventListener("click", function () {
  const listaBebidas = document.getElementById("lista-bebidas");
  listaBebidas.classList.toggle("ocultar");
});

