let resultado = "";

/* -------- EJERCICIOS BÁSICOS -------- */

// Ejercicio 1: Precio total con IVA
let precio = 300;
let iva = 21;
let total = precio + (precio * iva / 100);
resultado += `<p><strong>Ejercicio 1:</strong> El precio total es $${total}</p>`;

// Ejercicio 2: Área y perímetro de un cuadrado
let lado = 5;
let area = lado * lado;
let perimetro = 4 * lado;
resultado += `<p><strong>Ejercicio 2:</strong> Área = ${area}, Perímetro = ${perimetro}</p>`;

// Ejercicio 3: Saludo al usuario
let nombreUsuario = prompt("Ejercicio 3 - Escribe tu nombre:");
resultado += `<p><strong>Ejercicio 3:</strong> Hola, ${nombreUsuario}</p>`;

// Ejercicio 4: Promedio de 3 números
let num1 = parseInt(prompt("Ejercicio 4 - Escribe el primer número:"));
let num2 = parseInt(prompt("Escribe el segundo número:"));
let num3 = parseInt(prompt("Escribe el tercer número:"));
let promedio = (num1 + num2 + num3) / 3;
resultado += `<p><strong>Ejercicio 4:</strong> El promedio es ${promedio.toFixed(2)}</p>`;

// Ejercicio 5: Consumo de combustible
let litros = parseFloat(prompt("Ejercicio 5 - Ingrese litros de nafta consumidos:"));
let kms = parseFloat(prompt("Ingrese kilómetros recorridos:"));
let consumo = litros / kms;
resultado += `<p><strong>Ejercicio 5:</strong> Consumo por km: ${consumo.toFixed(2)} L/km</p>`;

/* -------- EJERCICIOS CON OBJETOS -------- */

// Ejercicio 6: Ficha de actividad
class Ficha {
  constructor(nombre) {
    this.nombre = nombre;
    this.sesiones = [];
    this.numsesiones = 0;
  }

  anotar(km) {
    this.sesiones.push(km);
    this.numsesiones++;
  }

  media() {
    if (this.numsesiones === 0) return 0;
    let total = this.sesiones.reduce((a, b) => a + b, 0);
    return total / this.numsesiones;
  }
}

const ficha1 = new Ficha("Pedro");
ficha1.anotar(5);
ficha1.anotar(7);
ficha1.anotar(3);
resultado += `<p><strong>Ejercicio 6:</strong> Media de km recorridos por ${ficha1.nombre} = ${ficha1.media().toFixed(2)} km</p>`;

// Ejercicio 7: Factura y clientes
const clientes = [
  { nombre: "Juan", email: "juan@mail.com", telefono: "123456" },
  { nombre: "Lucía", email: "lucia@mail.com", telefono: "654321" },
  { nombre: "Carlos", email: "carlos@mail.com", telefono: "987654" }
];

class Factura {
  constructor(idCliente, total) {
    this.idCliente = idCliente;
    this.total = total;
    this.estado = "PENDIENTE";
  }

  cobrar() {
    this.estado = "PAGADA";
  }

  imprimir() {
    const cliente = clientes[this.idCliente];
    return `
      <p><strong>Ejercicio 7:</strong><br>
      Cliente: ${cliente.nombre}<br>
      Email: ${cliente.email}<br>
      Teléfono: ${cliente.telefono}<br>
      Total: $${this.total}<br>
      Estado: ${this.estado}</p>
    `;
  }
}

const factura1 = new Factura(1, 2500);
resultado += factura1.imprimir();
factura1.cobrar();
resultado += factura1.imprimir();

// Ejercicio 8: Proveedor y artículo
class Proveedor {
  constructor(nombre, email, telefono) {
    this.nombre = nombre;
    this.email = email;
    this.telefono = telefono;
  }
}

class Articulo {
  constructor(nombre, precio, proveedor) {
    this.nombre = nombre;
    this.precio = precio;
    this.proveedor = proveedor;
  }

  telefono() {
    return {
      nombreProveedor: this.proveedor.nombre,
      telefono: this.proveedor.telefono
    };
  }
}

const proveedor1 = new Proveedor("Samsung Arg.", "samgung_arg@proveedora.com", "0810-555-123");
const articulo1 = new Articulo("Monitor 24\"", 80000, proveedor1);
const info = articulo1.telefono();

resultado += `<p><strong>Ejercicio 8:</strong> El artículo "${articulo1.nombre}" tiene como proveedor a ${info.nombreProveedor} (Tel: ${info.telefono})</p>`;

// Mostrar resultados
document.getElementById("resultado").innerHTML = resultado;

