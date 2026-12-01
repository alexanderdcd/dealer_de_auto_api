import { Router } from 'express';
import {
  crearVenta,
  obtenerVentas,
  actualizarVenta,
  eliminarVenta,
  reporteVentasPorVendedor
} from '../controllers/ventas.controller.js';

const router = Router();

//agreacion siempre antes de /:id
router.get('/reportes/vendedores', reporteVentasPorVendedor);

//crud de Ventas
router.post('/', crearVenta);
router.get('/', obtenerVentas);
router.put('/:id', actualizarVenta);
router.delete('/:id', eliminarVenta);

export default router;