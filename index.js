// dos paquetes de node dayjs es para las fechas y chalk para dar estilos y formatos a la salida de datos en consola
var dayjs = require("dayjs");
var chalk = require("chalk");

const pesoLB = 25;
const distanciaKM = 300;
const costoBase = 50;
const maxLimitePeso = 5;
const maxLimiteDistancia = 50;

let recargoPeso = 0;
if (pesoLB > maxLimitePeso) {
  recargoPeso = (pesoLB - maxLimitePeso) * 20;
}

let recargoDistancia = 0;
if (distanciaKM > maxLimiteDistancia) {
  recargoDistancia = (distanciaKM - maxLimiteDistancia) * 10;
}

const costoTotal = costoBase + recargoPeso + recargoDistancia;
const diasDeProcesamiento = 2;
const diasDeTransporte = Math.ceil(distanciaKM / 100);
const fechaEntrega = dayjs()
  .add(diasDeProcesamiento + diasDeTransporte, "day")
  .format("YYYY-MM-DD");
  
console.log(chalk.cyan("---- Resumen del envio ----"));
console.log(chalk.white(`Costo base: L${costoBase.toFixed(2)}`));
console.log(chalk.yellow(`Recargo por peso: L${recargoPeso.toFixed(2)}`));
console.log(chalk.magenta.underline(`Recargo por distancia: L${recargoDistancia.toFixed(2)}`));
console.log(chalk.green.bold(`Costo total: L${costoTotal.toFixed(2)}`));
console.log(chalk.blue(`Fecha estimada de entrega: ${fechaEntrega}`));
