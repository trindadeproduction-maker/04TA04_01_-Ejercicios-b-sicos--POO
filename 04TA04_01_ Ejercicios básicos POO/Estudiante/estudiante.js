class Estudiante {
  constructor(nombre, asistencia) {
    this.nombre = nombre;
    this.notas = [];
    this.asistencia = asistencia;
  }

  agregarNota(nota) {
    if (nota >= 0 && nota <= 10) {
      this.notas.push(nota);
    }
  }

  promedio() {
    let suma = 0;
    for (let n of this.notas) suma += n;
    return suma / this.notas.length;
  }

  aprobo() {
    return this.promedio() >= 5 && this.asistencia >= 75;
  }

  resumen() {
    alert(this.nombre + " " + this.promedio() + " " + this.asistencia);
  }
}

const est = new Estudiante("Ana", 80);