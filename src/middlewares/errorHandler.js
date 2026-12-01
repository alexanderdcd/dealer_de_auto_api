export const errorHandler = (err, req, res, next) => {
  console.error('Error atrapado:', err.message);

  //error de id mal formado en MongoDB CastError
  if (err.name === 'CastError') {
    return res.status(400).json({ ok: false, mensaje: 'El ID enviado no tiene un formato valido de MongoDB' });
  }

  //error de campo unico duplicado (ej. mismo chasis)
  if (err.code === 11000) {
    return res.status(400).json({ ok: false, mensaje: 'Ya existe un registro con ese identificador unico (chasis o factura)' });
  }

  //error de validacion de Mongoose
  if (err.name === 'ValidationError') {
    const detalles = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({ ok: false, mensaje: 'Datos invalidos', detalles });
  }

  res.status(err.statusCode || 500).json({
    ok: false,
    mensaje: err.message || 'Error interno del servidor'
  });
};