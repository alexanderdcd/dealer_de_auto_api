import mongoose from 'mongoose';

const ventaSchema = new mongoose.Schema({
  factura: { type: String, required: true, unique: true },
  chasis: { type: String, required: true },
  cliente_cedula: { type: String, required: true },
  vendedor: { type: String, required: true },
  monto_final_rd: { type: Number, required: true },
  metodo_pago: { type: String, enum: ['Contado', 'Financiado'] },
  fecha: { type: Date, default: Date.now }
});

export default mongoose.model('Venta', ventaSchema, 'ventas');