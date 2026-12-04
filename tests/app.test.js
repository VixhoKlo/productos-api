const request = require('supertest');
const app = require('../src/app');
const productos = require('../src/productos');

beforeEach(() => {
  productos.reiniciar();
});

describe('GET /health', () => {
  it('responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('GET /api/productos', () => {
  it('lista los productos iniciales', async () => {
    const res = await request(app).get('/api/productos');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
  });
});

describe('GET /api/productos/:id', () => {
  it('devuelve un producto existente', async () => {
    const res = await request(app).get('/api/productos/1');
    expect(res.status).toBe(200);
    expect(res.body.nombre).toBe('Teclado');
  });

  it('devuelve 404 si no existe', async () => {
    const res = await request(app).get('/api/productos/999');
    expect(res.status).toBe(404);
  });
});

describe('POST /api/productos', () => {
  it('crea un producto válido', async () => {
    const res = await request(app)
      .post('/api/productos')
      .send({ nombre: '  Audífonos ', precio: 24990 });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 4, nombre: 'Audífonos', precio: 24990 });

    const lista = await request(app).get('/api/productos');
    expect(lista.body).toHaveLength(4);
  });

  it('rechaza un nombre vacío', async () => {
    const res = await request(app).post('/api/productos').send({ nombre: '', precio: 10 });
    expect(res.status).toBe(400);
  });

  it('rechaza un precio inválido', async () => {
    const res = await request(app).post('/api/productos').send({ nombre: 'X', precio: -5 });
    expect(res.status).toBe(400);
  });

  it('rechaza un cuerpo vacío', async () => {
    const res = await request(app).post('/api/productos');
    expect(res.status).toBe(400);
  });
});
