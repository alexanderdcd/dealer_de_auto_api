import { Router } from 'express';
import {
  crearCliente,
  obtenerClientes,
  actualizarCliente,
  eliminarCliente
} from '../controllers/clientes.controller.js';

const router = Router();

router.post('/', crearCliente);
router.get('/', obtenerClientes);
router.put('/:id', actualizarCliente);
router.delete('/:id', eliminarCliente);

export default router;