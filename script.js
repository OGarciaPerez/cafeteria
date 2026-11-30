const producto = "Café";
const precio = 3;
const unidades = 3;

const total = precio * unidades;
console.log(
  "Pedido: " + unidades + " " + producto + ", total: " + total + " euros.",
);

if (total > 10) {
  console.log("Gastos de envío gratuitos al superar los 10 euros.");
} else {
  console.log("Gastos de envío: 2 euros.");
}
