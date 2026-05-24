const express = require('express');

module.exports = (Factura) => {
  const router = express.Router();

  router.get('/', async (req, res) => {
    try {
      const facturas = await Factura.findAll({ order: [['fecha', 'DESC']] });
      res.json(facturas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/:id', async (req, res) => {
    try {
      const factura = await Factura.findByPk(req.params.id);
      if (!factura) return res.status(404).json({ error: 'Factura no encontrada' });
      res.json(factura);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.post('/', async (req, res) => {
    try {
      const { cliente, rfc, fecha, monto, concepto } = req.body;
      const factura = await Factura.create({ cliente, rfc, fecha, monto, concepto });
      res.status(201).json(factura);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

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

  return router;
};
