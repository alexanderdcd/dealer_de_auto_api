import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';
import Cliente from '../src/models/Cliente.js';
import Vehiculo from '../src/models/Vehiculo.js';
import Venta from '../src/models/Venta.js';

test('la aplicación carga sus rutas', () => {
  assert.equal(typeof app, 'function');
});

test('valida los datos requeridos de un vehículo', async () => {
  await assert.rejects(new Vehiculo({}).validate(), (error) => {
    assert.equal(error.name, 'ValidationError');
    assert.ok(error.errors.chasis);
    assert.ok(error.errors.marca);
    return true;
  });
});

test('rechaza valores no permitidos para el vehículo', async () => {
  const vehiculo = new Vehiculo({
    chasis: 'TEST123',
    marca: 'Toyota',
    modelo: 'Corolla',
    anio: 2025,
    color: 'Blanco',
    precio_rd: -1,
    kilometraje: 0,
    estado: 'En reparacion'
  });

  await assert.rejects(vehiculo.validate(), (error) => {
    assert.ok(error.errors.precio_rd);
    assert.ok(error.errors.estado);
    return true;
  });
});

test('valida los campos obligatorios de un cliente', async () => {
  await assert.rejects(new Cliente({}).validate(), (error) => {
    assert.equal(error.name, 'ValidationError');
    assert.ok(error.errors.cedula);
    assert.ok(error.errors.nombre);
    return true;
  });
});

test('rechaza metodos de pago no permitidos en una venta', async () => {
  const venta = new Venta({
    factura: 'F-TEST-1',
    chasis: 'TEST123',
    cliente_cedula: '00112345678',
    vendedor: 'Vendedor de prueba',
    monto_final_rd: 100000,
    metodo_pago: 'Tarjeta'
  });

  await assert.rejects(venta.validate(), (error) => {
    assert.ok(error.errors.metodo_pago);
    return true;
  });
});
