class TarjetaCredito {
  constructor(titular, limite) {
    this.titular = titular;
    this.saldo = 0;
    this.limite = limite;
    this.activa = false;
  }

  activar() {
    this.activa = true;
  }

  desactivar() {
    this.activa = false;
  }

  comprar(cantidad) {
    if (!this.activa) {
      console.log("Tarjeta desactivada");
      return;
    }

    if (this.saldo + cantidad > this.limite) {
      console.log("Supera el límite");
      return;
    }

    this.saldo += cantidad;
  }

  pagar(cantidad) {
    this.saldo -= cantidad;
    if (this.saldo < 0) this.saldo = 0;
  }

  disponible() {
    return this.limite - this.saldo;
  }

  estado() {
    return `Titular: ${this.titular}, Saldo: ${this.saldo}, Disponible: ${this.disponible()}, Activa: ${this.activa}`;
  }
}

const tarjeta = new TarjetaCredito("Juan", 500);