import mongoose from 'mongoose';

const vehiculoSchema = new mongoose.Schema({
  chasis: { type: String, required: [true, 'El chasis es obligatorio'], unique: true, trim: true },
  marca: { type: String, required: [true, 'La marca es obligatoria'], trim: true },
  modelo: { type: String, required: [true, 'El modelo es obligatorio'], trim: true },
  anio: { type: Number, required: [true, 'El ano es obligatorio'] },
  color: { type: String, required: true },
  precio_rd: { type: Number, required: [true, 'El precio es obligatorio'], min: 0 },
  kilometraje: { type: Number, required: true, min: 0 },
  estado: { 
    type: String, 
    enum: ['Disponible', 'Reservado', 'Vendido'], 
    default: 'Disponible' 
  },
  extras: [{ type: String }]
}, { timestamps: true });

// indice compuesto justificado (Regla ESR: Equality, Sort, Range)
vehiculoSchema.index({ estado: 1, marca: 1, precio_rd: 1 });

export default mongoose.model('Vehiculo', vehiculoSchema, 'vehiculos');