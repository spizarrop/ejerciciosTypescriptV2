var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Ejercicio 1
var Personaje = /** @class */ (function () {
    function Personaje(nombre, edad, vivo, dato, habilidades) {
        this.nombre = nombre;
        this.edad = edad;
        this.vivo = vivo;
        this.dato = dato;
        this.habilidades = habilidades;
    }
    return Personaje;
}());
var Mario = new Personaje("Mario", 20, true, "Rojo", ["salto", "fuerza"]);
console.log(Mario);
// Ejercicio 2 y 3
var FormaGeometrica = /** @class */ (function () {
    function FormaGeometrica(base, altura) {
        this.base = base;
        this.altura = altura;
    }
    return FormaGeometrica;
}());
var Rectangulo = /** @class */ (function (_super) {
    __extends(Rectangulo, _super);
    function Rectangulo() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Rectangulo.prototype.calcularArea = function () {
        return this.base * this.altura;
    };
    return Rectangulo;
}(FormaGeometrica));
var Triangulo = /** @class */ (function (_super) {
    __extends(Triangulo, _super);
    function Triangulo() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Triangulo.prototype.calcularArea = function () {
        return (this.base * this.altura) / 2;
    };
    return Triangulo;
}(FormaGeometrica));
var forma1 = new Rectangulo(10, 4);
console.log(forma1.calcularArea());
var forma2 = new Triangulo(4, 6);
console.log(forma2.calcularArea());
// Ejercicio 4
function getVillano(nombre, edad, arma) {
    if (arma === void 0) { arma = "pistola"; }
    if (edad !== undefined) {
        return "".concat(nombre, " tiene una edad de: ").concat(edad, " y arma: ").concat(arma);
    }
    else {
        return "".concat(nombre, " no tiene edad definida y arma: ").concat(arma);
    }
}
console.log(getVillano("Gru"));
// Ejercicio 5
var obtenerDoble = function (a, b) {
    return (a + b) * 2;
};
console.log(obtenerDoble(5, 3));
var obtenerTriple = function (a, b, c) {
    return (a + b + c) * 3;
};
console.log(obtenerTriple(5, 3, 2));
var camaleon = {
    tipo: "reptil",
    peculiaridad: "camuflarse"
};
console.log(camaleon);
