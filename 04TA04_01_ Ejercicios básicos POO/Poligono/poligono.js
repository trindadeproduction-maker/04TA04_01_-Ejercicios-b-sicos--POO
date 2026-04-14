class Poligono {
  constructor(lados, longitudLado, apotema = null, altura = null) {
    if (lados < 3) throw "Mínimo 3 lados";

    this.lados = lados;
    this.longitudLado = longitudLado;
    this.apotema = apotema;
    this.altura = altura;
  }

  perimetro() {
    return this.lados * this.longitudLado;
  }

  area() {
    if (!this.apotema) return "No hay apotema";
    return (this.perimetro() * this.apotema) / 2;
  }

  tipo() {
    const nombres = {
      3: "Triángulo",
      4: "Cuadrado",
      5: "Pentágono",
      6: "Hexágono"
    };
    return nombres[this.lados] || "Polígono";
  }

  volumen() {
    if (!this.altura) return "No hay altura";
    return this.area() * this.altura;
  }

  resumen() {
    return {
      perimetro: this.perimetro(),
      area: this.area(),
      tipo: this.tipo(),
      volumen: this.volumen()
    };
  }
}

const poli = new Poligono(5, 4, 3, 10);