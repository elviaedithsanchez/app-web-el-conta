const express = require('express');
const { Sequelize } = require('sequelize');
const path = require('path');
const config = require('./config/database');

// ── Conexión a PostgreSQL ──
const sequelize = new Sequelize({
  host: config.database.host,
  port: config.database.port,
  database: config.database.name,
  username: config.database.user,
  password: config.database.password,
  dialect: 'postgres',
  logging: false,
});

// ── Modelos ──
const FacturaModel = require('./models/Factura')(sequelize);

// ── Express ──
const app = express();
const PORT = config.server.port;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ── Rutas API ──
const facturasRouter = require('./routes/facturas')(FacturaModel);
app.use('/api/facturas', facturasRouter);

// ── SPA fallback: servir index.html para rutas no encontradas ──
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Ruta no encontrada' });
  }
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Iniciar servidor ──
async function iniciar() {
  try {
    await sequelize.authenticate();
    console.log('✓ Conexión a PostgreSQL establecida.');
    await sequelize.sync();
    console.log('✓ Modelos sincronizados con la base de datos.');
    app.listen(PORT, () => {
      console.log(`✓ Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('✗ Error al conectar con PostgreSQL:', err.message);
    console.log('\nAsegúrate de:');
    console.log('  1. Tener PostgreSQL corriendo (usa: docker run -d ...)');
    console.log('  2. Revisar la config en config/database.js');
    console.log('  3. Ejecutar setup.sql para crear la base de datos\n');
    process.exit(1);
  }
}

iniciar();
