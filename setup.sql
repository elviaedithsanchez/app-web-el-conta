-- ============================================
-- Script de configuración de la base de datos
-- App: Facturación Simple
-- Motor: PostgreSQL
-- ============================================

-- 1. Crear la base de datos (ejecutar como superusuario)
CREATE DATABASE facturacion;

-- 2. Conectarse a la base de datos
\c facturacion;

-- 3. Crear la tabla de facturas
CREATE TABLE IF NOT EXISTS facturas (
    id          SERIAL PRIMARY KEY,
    cliente     VARCHAR(255) NOT NULL,
    rfc         VARCHAR(13)  NOT NULL,
    fecha       DATE         NOT NULL,
    monto       NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    concepto    TEXT,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 4. Índice para búsquedas por RFC
CREATE INDEX IF NOT EXISTS idx_facturas_rfc ON facturas (rfc);

-- 5. Datos de ejemplo (seed)
INSERT INTO facturas (cliente, rfc, fecha, monto, concepto) VALUES
    ('Comercializadora López', 'LOPJ850101H89', '2026-01-15', 12500.00, 'Servicios de consultoría fiscal'),
    ('Restaurante El Sazón',   'SAZR920303MNA', '2026-02-20',  8500.50, 'Mantenimiento contable mensual'),
    ('Ferremateriales El Norte','FENO780512KJ7','2026-03-10', 22000.00, 'Declaración anual 2025')
ON CONFLICT DO NOTHING;
