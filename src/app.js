import express from 'express';
import cors from 'cors';
import vehiculosRoutes from './routes/vehiculos.routes.js';
import clientesRoutes from './routes/clientes.routes.js';
import ventasRoutes from './routes/ventas.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

//middlewares globales
app.use(cors());
app.use(express.json());

//rutas principales
app.use('/api/vehiculos', vehiculosRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/ventas', ventasRoutes);

//middleware de manejo de errores siempre va al final
app.use(errorHandler);

export default app;