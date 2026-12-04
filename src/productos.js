// Almacenamiento en memoria de productos (suficiente para el taller).
const INICIALES = [
  { id: 1, nombre: 'Teclado', precio: 15990 },
  { id: 2, nombre: 'Mouse', precio: 8990 },
  { id: 3, nombre: 'Monitor', precio: 129990 },
];

let productos = [];
let siguienteId = 1;

function reiniciar() {
  productos = INICIALES.map((p) => ({ ...p }));
  siguienteId = productos.length + 1;
}

function listar() {
  return productos;
}

function obtener(id) {
  return productos.find((p) => p.id === id);
}

function crear({ nombre, precio }) {
  const producto = { id: siguienteId++, nombre, precio };
  productos.push(producto);
  return producto;
}

reiniciar();

module.exports = { listar, obtener, crear, reiniciar };
