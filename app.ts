// Ejercicio 1
class Personaje {
  public nombre: string;
  public edad: number;
  public vivo: boolean;
  public dato: any;
  public habilidades: string[];

  constructor(nombre: string, edad: number, vivo: boolean, dato: any, habilidades: string[]) {
    this.nombre = nombre;
    this.edad = edad;
    this.vivo = vivo;
    this.dato = dato;
    this.habilidades = habilidades;
  }
}

const Mario: Personaje = new Personaje("Mario",20,true,"Rojo",["salto","fuerza"]);
console.log(Mario);

// Ejercicio 2 y 3
class FormaGeometrica {
  public base: number;
  public altura: number;

  constructor(base: number, altura: number) {
    this.base = base;
    this.altura = altura;
  }

}

class Rectangulo extends FormaGeometrica {
  public calcularArea():number {
    return this.base*this.altura;
  }
}

class Triangulo extends FormaGeometrica {
  public calcularArea(): number {
    return (this.base * this.altura) / 2;
  }
}

const forma1: Rectangulo = new Rectangulo(10,4);
console.log(forma1.calcularArea());

const forma2: Triangulo = new Triangulo(4,6);
console.log(forma2.calcularArea());

// Ejercicio 4
function getVillano(nombre: string, edad?: number, arma: string = "pistola"): string {
  if (edad !== undefined) {
    return `${nombre} tiene una edad de: ${edad} y arma: ${arma}`;
  } else {
    return `${nombre} no tiene edad definida y arma: ${arma}`;
  }
}
console.log(getVillano("Gru"));

// Ejercicio 5
const obtenerDoble = (a: number, b: number): number => {
  return (a + b) * 2;
};
console.log(obtenerDoble(5,3));

const obtenerTriple = (a: number, b: number, c: number): number => {
  return (a + b + c) * 3;
};
console.log(obtenerTriple(5,3,2));

// Ejercicio 6
interface Animal {
  tipo: string;
  peculiaridad: string;
}

const camaleon: Animal = {
  tipo: "reptil",
  peculiaridad: "camuflarse"
};
console.log(camaleon);