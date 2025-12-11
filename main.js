const mensajeBienvenida ="¡Hola! 👋 ¡Qué bueno tenerte aquí! Estás a un paso de simplificar tus finanzas. Usa este Simulador de Gastos para ingresar tus datos mensuales y ver exactamente a dónde va tu dinero.";

let ingresoMensual= 0;
let gastosFijo= 0;
let gastosVariables = [];

function ingresarDatos() {
    alert(mensajeBienvenida);

    ingresoMensual = parseFloat(prompt("ingrese su ingreso mensual(en pesos):"));
    gastosFijo = parseFloat(prompt("ingrese el total de sus gastos fijos(alquiler, expensas, servicios, etc:"))

    let continuar = true;

    while (continuar) {
        let gasto = parseFloat(prompt("ingrese un gasto variable(por ejemplo salidas, compras, etc):"))
        gastosVariables.push(gasto);

        continuar = confirm("¿Desea agregar otro gasto variable?");

    }
    console.log("datos ingresados corectamente");
    
}
function calcularAhorro(){
    let totalGastosVariables = 0;


    for (let i = 0; i< gastosVariables.length; i++){
        totalGastosVariables += gastosVariables[i];
    }


let totalGastos = gastosFijo + totalGastosVariables;

let ahorroMensual = ingresoMensual - totalGastos;

console.log("Gastos fijos: $" + gastosFijo);

console.log("Gastos variables: $" + totalGastosVariables);

console.log("Ahorro mensual: $" + ahorroMensual);

return ahorroMensual;
}

function mostrarResultados() {
  let ahorro = calcularAhorro();

  if (ahorro > 0) {
    alert("¡Felicitaciones! Este mes ahorraste $" + ahorro);
  } else if (ahorro === 0) {
    alert("Tus gastos estan equilibrados. No te sobra, ni te falta.");
  } else {
    alert("¡Atención! Tus gastos superan tus ingresos en $" + (ahorro));
  }
}

ingresarDatos();
mostrarResultados();  