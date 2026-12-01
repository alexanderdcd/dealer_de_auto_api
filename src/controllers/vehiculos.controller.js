import Vehiculo from '../models/Vehiculo.js';
import Venta from '../models/Venta.js';

//create: registrar vehiculo nuevo en el patio
export const crearVehiculo = async (req, res, next) => {
  try {
    const nuevoVehiculo = await Vehiculo.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Vehiculo ingresado al patio', data: nuevoVehiculo });
  } catch (error) {
    next(error);
  }
};

//read: Listar vehiculos (aprovecha el indice compuesto si filtras por estado, marca o precioMax)
export const obtenerVehiculos = async (req, res, next) => {
  try {
    const { estado, marca, precioMax } = req.query;
    const filtro = {};

    if (estado) filtro.estado = estado;
    if (marca) filtro.marca = marca;
    if (precioMax) filtro.precio_rd = { $lte: Number(precioMax) };

    const vehiculos = await Vehiculo.find(filtro).sort({ precio_rd: 1 });
    res.json({ ok: true, total: vehiculos.length, data: vehiculos });
  } catch (error) {
    next(error);
  }
};

//read por id: Buscar un vehiculo especifico
export const obtenerVehiculoPorId = async (req, res, next) => {
  try {
    const vehiculo = await Vehiculo.findById(req.params.id);
    if (!vehiculo) {
      return res.status(404).json({ ok: false, mensaje: 'Ese vehiculo no aparece en el patio' });
    }
    res.json({ ok: true, data: vehiculo });
  } catch (error) {
    next(error);
  }
};

//update: actualizar precio, kilometraje o estado (ej. de Disponible a Vendido)
export const actualizarVehiculo = async (req, res, next) => {
  try {
    const actualizado = await Vehiculo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!actualizado) {
      return res.status(404).json({ ok: false, mensaje: 'No se encontro el vehiculo para actualizar' });
    }
    res.json({ ok: true, mensaje: 'Datos del vehiculo actualizados', data: actualizado });
  } catch (error) {
    next(error);
  }
};

//delete: eliminar un vehiculo del inventario
export const eliminarVehiculo = async (req, res, next) => {
  try {
    const eliminado = await Vehiculo.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ ok: false, mensaje: 'Ese vehiculo ya no existe' });
    }
    res.json({ ok: true, mensaje: 'Vehiculo eliminado del sistema', data: eliminado });
  } catch (error) {
    next(error);
  }
};

//agregacion 1 valorizacion del inventario disponible por marca
export const reporteInventarioPorMarca = async (req, res, next) => {
  try {
    const reporte = await Vehiculo.aggregate([
      { $match: { estado: 'Disponible' } },
      {
        $group: {
          _id: '$marca',
          unidades_disponibles: { $sum: 1 },
          capital_invertido_rd: { $sum: '$precio_rd' },
          precio_promedio_rd: { $avg: '$precio_rd' }
        }
      },
      { $sort: { capital_invertido_rd: -1 } }
    ]);
    res.json({ ok: true, reporte: 'Inventario Disponible por Marca', data: reporte });
  } catch (error) {
    next(error);
  }
};

//agregacion 2 ranking de vendedores y calculo de comision del 3%
export const reporteVentasPorVendedor = async (req, res, next) => {
  try {
    const reporte = await Venta.aggregate([
      {
        $group: {
          _id: '$vendedor',
          autos_vendidos: { $sum: 1 },
          total_facturado_rd: { $sum: '$monto_final_rd' },
          comision_3pct_rd: { $sum: { $multiply: ['$monto_final_rd', 0.03] } }
        }
      },
      { $sort: { total_facturado_rd: -1 } }
    ]);
    res.json({ ok: true, reporte: 'Rendimiento de Vendedores', data: reporte });
  } catch (error) {
    next(error);
  }
};