# productos-api

API REST (Node.js + Express) que gestiona una lista de productos en memoria.
Es consumida por [productos-web](../productos-web).

## Endpoints

| Método | Ruta                  | Descripción              |
|--------|-----------------------|--------------------------|
| GET    | `/health`             | Estado del servicio      |
| GET    | `/api/productos`      | Lista los productos      |
| GET    | `/api/productos/:id`  | Obtiene un producto      |
| POST   | `/api/productos`      | Crea un producto (`{ "nombre": "X", "precio": 100 }`) |

## Desarrollo

```bash
npm install
npm test      # tests + cobertura en coverage/lcov.info
npm start     # http://localhost:3000
```

## Despliegue con Docker

| Ambiente | Comando                                                              | Puerto |
|----------|----------------------------------------------------------------------|--------|
| dev      | `docker compose -p productos-api-dev --env-file .env.dev up -d --build`   | 3001 |
| prod     | `docker compose -p productos-api-prod --env-file .env.prod up -d --build` | 3002 |

Ambos ambientes pueden correr al mismo tiempo.
