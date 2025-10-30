let nombreEstudiante = "Carlos";
let notaMateria1 = 4.5;
let notaMateria2 = 3.0;
let notaMateria3 = 3.8;

let promedio = (notaMateria1 + notaMateria2 + notaMateria3) / 3;

const notaMinimaAprobatoria = 3.5;

let resultado;
if (promedio >= notaMinimaAprobatoria) {
  resultado = "aprobó";
} else {
  resultado = "no aprobó";
}

console.log("Nombre del estudiante: " + nombreEstudiante);
console.log("Promedio de las materias: " + promedio);
console.log("El estudiante " + resultado + " con una nota mínima de " + notaMinimaAprobatoria);