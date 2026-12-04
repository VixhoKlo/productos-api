const express = require('express');
const productos = require('./productos');

const app = express();
app.disable('x-powered-by');
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', servicio: 'productos-api' });
});

app.get('/api/productos', (req, res) => {
  res.json(productos.listar());
});

app.get('/api/productos/:id', (req, res) => {
  const producto = productos.obtener(Number(req.params.id));
  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  return res.json(producto);
});

app.post('/api/productos', (req, res) => {
  const { nombre, precio } = req.body || {};
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    return res.status(400).json({ error: 'El nombre es obligatorio' });
  }
  if (typeof precio !== 'number' || Number.isNaN(precio) || precio < 0) {
    return res.status(400).json({ error: 'El precio debe ser un número mayor o igual a 0' });
  }
  const creado = productos.crear({ nombre: nombre.trim(), precio });
  return res.status(201).json(creado);
});

module.exports = app;
