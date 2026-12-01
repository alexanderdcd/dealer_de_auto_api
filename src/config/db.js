import mongoose from 'mongoose';

export const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error('Falta configurar MONGO_URI en el archivo .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado a MongoDB Atlas (dealer_autos_rd)');
  } catch (error) {
    console.error('No fue posible conectar a MongoDB:', error.message);
    process.exit(1);
  }
};