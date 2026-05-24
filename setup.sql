CREATE DATABASE facturacion;

\c facturacion;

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

CREATE INDEX IF NOT EXISTS idx_facturas_rfc ON facturas (rfc);

INSERT INTO facturas (cliente, rfc, fecha, monto, concepto) VALUES
    ('Comercializadora Lopez', 'LOPJ850101H89', '2026-01-15', 12500.00, 'Servicios de consultoria fiscal'),
    ('Restaurante El Sazon',   'SAZR920303MNA', '2026-02-20',  8500.50, 'Mantenimiento contable mensual'),
    ('Ferremateriales El Norte','FENO780512KJ7','2026-03-10', 22000.00, 'Declaracion anual 2025')
ON CONFLICT DO NOTHING;
