const express = require('express');
const { Sequelize } = require('sequelize');
const path = require('path');
const config = require('./config/database');

const sequelize = new Sequelize({
  host: config.database.host,
  port: config.database.port,
  database: config.database.name,
  username: config.database.user,
  password: config.database.password,
  dialect: 'postgres',
  logging: false,
});

const FacturaModel = require('./models/Factura')(sequelize);

const app = express();
const PORT = config.server.port;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const facturasRouter = require('./routes/facturas')(FacturaModel);
app.use('/api/facturas', facturasRouter);

async function iniciar() {
  try {
    await sequelize.authenticate();
    console.log('Conexion a PostgreSQL establecida.');
    await sequelize.sync();
    console.log('Modelos sincronizados.');
    app.listen(PORT, () => {
      console.log(`Servidor en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Error al conectar con PostgreSQL:', err.message);
    process.exit(1);
  }
}

iniciar();
