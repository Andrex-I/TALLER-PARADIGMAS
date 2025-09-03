

const estudiantes = [
  { id: 1, nombre: "Ana", edad: 22, curso: "JavaScript", nota: 85 },
  { id: 2, nombre: "Carlos", edad: 19, curso: "Python", nota: 78 },
  { id: 3, nombre: "Luisa", edad: 24, curso: "JavaScript", nota: 92 },
  { id: 4, nombre: "Mateo", edad: 21, curso: "JavaScript", nota: 67 },
  { id: 5, nombre: "Daniela", edad: 23, curso: "JavaScript", nota: 88 }
];

// === Ejercicio 1 ===

const buenosJS = estudiantes.filter(est => est.curso === "JavaScript" && est.nota > 80);
console.log("JS > 80:", buenosJS);

const promedio = estudiantes.reduce((acc, est) => acc + est.nota, 0) / estudiantes.length;
console.log("Promedio:", promedio);

const mayores = estudiantes.filter(est => est.edad > 20).map(est => est.nombre);
console.log("Mayores de 20:", mayores);

const mejor = estudiantes.reduce((max, est) => est.nota > max.nota ? est : max, estudiantes[0]);
console.log("Mejor estudiante:", mejor);
