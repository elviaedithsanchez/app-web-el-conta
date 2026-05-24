# App de Facturacion Simple

Express + Sequelize + PostgreSQL (Node.js)

## Requisitos

- Node.js 18+
- Docker (para PostgreSQL)
- pnpm

## Docker - PostgreSQL

```bash
docker run -d --name facturacion-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:16

docker exec -i facturacion-db psql -U postgres < setup.sql
```

## Iniciar la app

```bash
pnpm install
pnpm start
```

Abrir http://localhost:3000

## Configuracion

Editar `config/database.js` si tu PostgreSQL usa otro usuario o puerto.

## Estructura

- `server.js` - servidor Express
- `config/database.js` - configuracion de conexion
- `models/Factura.js` - modelo Sequelize
- `routes/facturas.js` - rutas CRUD
- `public/` - paginas estaticas (inicio, facturas, enlaces)
- `setup.sql` - script de creacion de BD y datos de ejemplo
