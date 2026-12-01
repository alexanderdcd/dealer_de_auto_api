import Venta from '../models/Venta.js';

//create: registrar una venta nueva
export const crearVenta = async (req, res, next) => {
  try {
    const nuevaVenta = await Venta.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Venta facturada con exito', data: nuevaVenta });
  } catch (error) {
    next(error);
  }
};

//read: listar todas las ventas
export const obtenerVentas = async (req, res, next) => {
  try {
    const ventas = await Venta.find().sort({ fecha: -1 });
    res.json({ ok: true, total: ventas.length, data: ventas });
  } catch (error) {
    next(error);
  }
};

//update: actualizar metodo de pago o monto
export const actualizarVenta = async (req, res, next) => {
  try {
    const actualizada = await Venta.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!actualizada) return res.status(404).json({ ok: false, mensaje: 'Factura no encontrada' });
    res.json({ ok: true, mensaje: 'Factura actualizada', data: actualizada });
  } catch (error) {
    next(error);
  }
};

//delete: anular/eliminar una venta
export const eliminarVenta = async (req, res, next) => {
  try {
    const eliminada = await Venta.findByIdAndDelete(req.params.id);
    if (!eliminada) return res.status(404).json({ ok: false, mensaje: 'Esa factura no existe' });
    res.json({ ok: true, mensaje: 'Factura eliminada del sistema' });
  } catch (error) {
    next(error);
  }
};

//agregacion 2 Ranking de vendedores y calculo de comisión del 3%
export const reporteVentasPorVendedor = async (req, res, next) => {
  try {
    const reporte = await Venta.aggregate([
      {
        $group: {
          _id: '$vendedor',
          unidades_vendidas: { $sum: 1 },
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