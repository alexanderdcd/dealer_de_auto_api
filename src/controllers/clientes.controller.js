import Cliente from '../models/Cliente.js';

//create: registrar un cliente nuevo
export const crearCliente = async (req, res, next) => {
  try {
    const nuevoCliente = await Cliente.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Cliente registrado en el sistema', data: nuevoCliente });
  } catch (error) {
    next(error);
  }
};

//read: listar clientes con filtro opcional por ciudad=Santo Domingo
export const obtenerClientes = async (req, res, next) => {
  try {
    const filtro = {};
    if (req.query.ciudad) filtro.ciudad = req.query.ciudad;

    const clientes = await Cliente.find(filtro);
    res.json({ ok: true, total: clientes.length, data: clientes });
  } catch (error) {
    next(error);
  }
};

//update: actualizar presupuesto o telefono del cliente
export const actualizarCliente = async (req, res, next) => {
  try {
    const actualizado = await Cliente.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!actualizado) {
      return res.status(404).json({ ok: false, mensaje: 'Cliente no encontrado' });
    }
    res.json({ ok: true, mensaje: 'Datos del cliente actualizados', data: actualizado });
  } catch (error) {
    next(error);
  }
};

//delete: eliminar cliente
export const eliminarCliente = async (req, res, next) => {
  try {
    const eliminado = await Cliente.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ ok: false, mensaje: 'Ese cliente ya no existe' });
    }
    res.json({ ok: true, mensaje: 'Cliente eliminado del sistema' });
  } catch (error) {
    next(error);
  }
};