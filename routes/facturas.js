const express = require('express');
const { validarRFC } = require('../services/satScraper');

module.exports = (Factura) => {
  const router = express.Router();

  // GET /api/facturas — listar todas
  router.get('/', async (req, res) => {
    try {
      const facturas = await Factura.findAll({ order: [['fecha', 'DESC']] });
      res.json(facturas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // GET /api/facturas/:id — obtener una
  router.get('/:id', async (req, res) => {
    try {
      const factura = await Factura.findByPk(req.params.id);
      if (!factura) return res.status(404).json({ error: 'Factura no encontrada' });
      res.json(factura);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST /api/facturas — crear
  router.post('/', async (req, res) => {
    try {
      const { cliente, rfc, fecha, monto, concepto } = req.body;
      const factura = await Factura.create({ cliente, rfc, fecha, monto, concepto });
      res.status(201).json(factura);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // PUT /api/facturas/:id — actualizar
  router.put('/:id', async (req, res) => {
    try {
      const factura = await Factura.findByPk(req.params.id);
      if (!factura) return res.status(404).json({ error: 'Factura no encontrada' });
      const { cliente, rfc, fecha, monto, concepto } = req.body;
      await factura.update({ cliente, rfc, fecha, monto, concepto });
      res.json(factura);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  // DELETE /api/facturas/:id — eliminar
  router.delete('/:id', async (req, res) => {
    try {
      const factura = await Factura.findByPk(req.params.id);
      if (!factura) return res.status(404).json({ error: 'Factura no encontrada' });
      await factura.destroy();
      res.json({ mensaje: 'Factura eliminada' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // POST /api/validar-rfc — validar RFC contra el SAT
  router.post('/validar-rfc', async (req, res) => {
    const { rfc } = req.body;
    if (!rfc) return res.status(400).json({ error: 'RFC es requerido' });
    const resultado = await validarRFC(rfc);
    res.json(resultado);
  });

  return router;
};
