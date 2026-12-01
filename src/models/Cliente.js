import mongoose from 'mongoose';

const clienteSchema = new mongoose.Schema({
  cedula: { type: String, required: [true, 'La cedula es obligatoria'], unique: true, trim: true },
  nombre: { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
  telefono: { type: String, required: true, trim: true },
  ciudad: { type: String, required: true, trim: true },
  presupuesto_rd: { type: Number, required: true, min: 0 },
  busca_financiamiento: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Cliente', clienteSchema, 'clientes');