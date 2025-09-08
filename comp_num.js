// Solicita al usuario tres valores numéricos y muestra resultados en consola y alertas

const valorA = Number(prompt("Introduce el primer valor:"));
const valorB = Number(prompt("Introduce el segundo valor:"));
const valorC = Number(prompt("Introduce el tercer valor:"));

const valores = [valorA, valorB, valorC];

if (valores.every(v => v === valores[0])) {
    alert("Todos los valores ingresados son idénticos.");
    console.log("Todos los valores son iguales.");
} else {
    const maximo = Math.max(...valores);
    const minimo = Math.min(...valores);

    alert(`El valor más alto es: ${maximo}`);
    alert(`El valor más bajo es: ${minimo}`);
    console.log(`Valores ingresados: ${valores.join(", ")}`);
    console.log(`Máximo: ${maximo}, Mínimo: ${minimo}`);
}