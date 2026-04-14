class Coche {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidad = 0;
    this.encendido = false;
  }

  encender() {
    this.encendido = true;
    console.log("Coche encendido");
  }

  apagar() {
    this.encendido = false;
    this.velocidad = 0;
    console.log("Coche apagado");
  }

  acelerar(cantidad) {
    if (!this.encendido) {
      console.log(" No acelera por que está apagado");
      return;
    } else {
      this.velocidad += cantidad;
      console.log(" acelerarando ");
    }
  }

  frenar(cantidad) {
    this.velocidad -= cantidad;
    if (this.velocidad < 0) this.velocidad = 0;
    console.log(" ha frenado ");
    alert ("ha frenado");
  }

  estado() {
    return `Marca: ${this.marca}, Modelo: ${this.modelo}, Velocidad: ${this.velocidad}, Encendido: ${this.encendido}`;
  }
}


const miCoche = new Coche("Toyota", "Corolla");