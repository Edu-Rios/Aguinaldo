const nombre = document.getElementById('nombre');
const salario = document.getElementById('salario');
const meses = document.getElementById('meses');
const resultado = document.getElementById('resultado');
const pago = document.getElementById('pago');

function calcularAguinaldo() {
    var sueldo = parseFloat(salario.value);
    var tiempo = parseInt(meses.value);

    //calcular los años trabajoados y los meres restantes 
    var anios = Math.floor(tiempo / 12);
    var sobrante = tiempo % 12;

    //calcular su aguinaldo
    var aguinaldo = anios * 2000;
    aguinaldo += sobrante * 100;

    //no poder superar los 10,000
    if( aguinaldo > 10000 ) {
        aguinaldo = 10000;
    }
    resultado.textContent = 'El aguinaldo de ' + nombre.value + ' es de $' + aguinaldo;
    pago.textContent = 'El pago total es de $' + (sueldo + aguinaldo);

}