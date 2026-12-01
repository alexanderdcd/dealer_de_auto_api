import { Router } from 'express';
import {
  crearVehiculo,
  obtenerVehiculos,
  obtenerVehiculoPorId,
  actualizarVehiculo,
  eliminarVehiculo,
  reporteInventarioPorMarca,
  reporteVentasPorVendedor
} from '../controllers/vehiculos.controller.js';

const router = Router();

//rutas de agregacion van arriba del id para que express no piense que la palabra reporte es un id y tire un error
router.get('/reportes/inventario-marca', reporteInventarioPorMarca);
router.get('/reportes/ventas-vendedor', reporteVentasPorVendedor);

//rutas CRUD
router.post('/', crearVehiculo);
router.get('/', obtenerVehiculos);
router.get('/:id', obtenerVehiculoPorId);
router.put('/:id', actualizarVehiculo);
router.delete('/:id', eliminarVehiculo);

export default router;