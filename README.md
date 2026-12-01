# Dealer Auto API

Klk, este proyecto es una API pa manejar clientes, vehiculos y ventas de un dealer. Usa Express y MongoDB con Mongoose. Aqui tienes como prenderla y como consultarla desde Postman o desde `mongosh` hecho por Joan Alexander de la Cruz D.

## Que necesitas

- Node.js 20 o mas nuevo
- npm
- Una base de datos MongoDB
- `mongosh` si vas a tirar consultas directo en MongoDB

## Instalacion y arranque

1. Abre una terminal en la carpeta del proyecto.
2. Instala los paquetes:

   ```bash
   npm install
   ```

3. Crea un archivo `.env` en la raiz, usando `.env.example` como guia:

   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/dealer_autos_rd?retryWrites=true&w=majority
   ```

   Cambia los valores de ejemplo por los tuyos. No subas el `.env` ni compartas tu URI, porque ahi van tus credenciales.

4. Prende el servidor:

   ```bash
   npm run dev
   ```

   Para correrlo sin modo de desarrollo:

   ```bash
   npm start
   ```

   Si todo sale bien, veras que conecto a MongoDB y que esta escuchando en el puerto configurado.

5. Para correr las pruebas:

   ```bash
   npm test
   ```

   Ese comando es como pasarle un chequeo rapido al proyecto antes de seguir. Node revisa que la app y sus rutas carguen, y que los modelos no acepten datos vacios o valores que no van. Si todo sale bien, veras las pruebas marcadas como `ok`.

   Estas pruebas no mandan requests como Postman ni se conectan a MongoDB; chequean la carga de la app y las validaciones de los datos. Por eso puedes correr `npm test` sin prender el servidor ni tener la base conectada. Si una prueba falla, mira el nombre del chequeo y el error que aparece pa saber que ajustar.

## Postman

Pon el metodo y la URL que aparecen abajo. La base para todos los ejemplos es:

```text
http://localhost:3000
```

Pa crear o actualizar datos, usa **Body > raw > JSON** y este header:

```text
Content-Type: application/json
```

En las rutas que dicen `:id`, cambia eso por el `_id` real que MongoDB devolvio. No escribas los dos puntos.

### Clientes

| Metodo | URL | Que hace |
| --- | --- | --- |
| GET | `/api/clientes` | Trae todos los clientes |
| GET | `/api/clientes?ciudad=Santo%20Domingo` | Filtra por ciudad |
| POST | `/api/clientes` | Registra un cliente |
| PUT | `/api/clientes/:id` | Actualiza un cliente |
| DELETE | `/api/clientes/:id` | Borra un cliente |

Ejemplo para `POST /api/clientes`:

```json
{
  "cedula": "00112345678",
  "nombre": "Juan Perez",
  "telefono": "8095551234",
  "ciudad": "Santo Domingo",
  "presupuesto_rd": 2500000,
  "busca_financiamiento": true
}
```

### Vehiculos

| Metodo | URL | Que hace |
| --- | --- | --- |
| GET | `/api/vehiculos` | Trae todos los vehiculos |
| GET | `/api/vehiculos?estado=Disponible` | Filtra por estado |
| GET | `/api/vehiculos?marca=Toyota&precioMax=2000000` | Filtra por marca y precio maximo |
| GET | `/api/vehiculos/:id` | Busca un vehiculo por su ID |
| POST | `/api/vehiculos` | Registra un vehiculo |
| PUT | `/api/vehiculos/:id` | Actualiza un vehiculo |
| DELETE | `/api/vehiculos/:id` | Borra un vehiculo |
| GET | `/api/vehiculos/reportes/inventario-marca` | Resume el inventario disponible por marca |
| GET | `/api/vehiculos/reportes/ventas-vendedor` | Muestra ventas agrupadas por vendedor |

Ejemplo para `POST /api/vehiculos`:

```json
{
  "chasis": "ABC123456789",
  "marca": "Toyota",
  "modelo": "Corolla",
  "anio": 2025,
  "color": "Blanco",
  "precio_rd": 1800000,
  "kilometraje": 0,
  "estado": "Disponible",
  "extras": ["Camara", "Bluetooth"]
}
```

Los estados permitidos son `Disponible`, `Reservado` y `Vendido`.

### Ventas

| Metodo | URL | Que hace |
| --- | --- | --- |
| GET | `/api/ventas` | Trae todas las ventas |
| POST | `/api/ventas` | Registra una venta |
| PUT | `/api/ventas/:id` | Actualiza una venta |
| DELETE | `/api/ventas/:id` | Elimina una venta |
| GET | `/api/ventas/reportes/vendedores` | Resume ventas y comision por vendedor |

Ejemplo para `POST /api/ventas`:

```json
{
  "factura": "F-2026-001",
  "chasis": "ABC123456789",
  "cliente_cedula": "00112345678",
  "vendedor": "Maria Lopez",
  "monto_final_rd": 1750000,
  "metodo_pago": "Contado"
}
```

Los metodos de pago permitidos son `Contado` y `Financiado`. Si no mandas `fecha` por la API, Mongoose le pone la fecha actual.

## Consultas directas con mongosh

Conectate usando el valor de `MONGO_URI` de tu `.env`. No pongas la URI real en capturas, chats ni archivos publicos:

```bash
mongosh "<tu MONGO_URI>"
```

Ya dentro de `mongosh`, selecciona la misma base de datos que aparece en tu URI. En el ejemplo de arriba se llama `dealer_autos_rd`:

```javascript
use dealer_autos_rd
```

### Consultas de clientes

```javascript
// Ver todos
db.clientes.find().pretty()

// Buscar por ciudad
db.clientes.find({ ciudad: "Santo Domingo" }).pretty()

// Buscar uno por cedula
db.clientes.findOne({ cedula: "00112345678" })

// Contar clientes
db.clientes.countDocuments()

// Insertar uno
db.clientes.insertOne({
  cedula: "00112345678",
  nombre: "Juan Perez",
  telefono: "8095551234",
  ciudad: "Santo Domingo",
  presupuesto_rd: 2500000,
  busca_financiamiento: true
})

// Actualizar telefono por cedula
db.clientes.updateOne(
  { cedula: "00112345678" },
  { $set: { telefono: "8095559999" } }
)

// Borrar por cedula
db.clientes.deleteOne({ cedula: "00112345678" })
```

### Consultas de vehiculos

```javascript
// Ver todos
db.vehiculos.find().pretty()

// Ver los disponibles
db.vehiculos.find({ estado: "Disponible" }).pretty()

// Toyota con precio hasta 2 millones
db.vehiculos.find({
  marca: "Toyota",
  precio_rd: { $lte: 2000000 }
}).pretty()

// Buscar por chasis
db.vehiculos.findOne({ chasis: "ABC123456789" })

// Contar vehiculos disponibles
db.vehiculos.countDocuments({ estado: "Disponible" })

// Insertar uno
db.vehiculos.insertOne({
  chasis: "ABC123456789",
  marca: "Toyota",
  modelo: "Corolla",
  anio: 2025,
  color: "Blanco",
  precio_rd: 1800000,
  kilometraje: 0,
  estado: "Disponible",
  extras: ["Camara", "Bluetooth"]
})

// Cambiar estado por chasis
db.vehiculos.updateOne(
  { chasis: "ABC123456789" },
  { $set: { estado: "Reservado" } }
)

// Borrar por chasis
db.vehiculos.deleteOne({ chasis: "ABC123456789" })
```

### Consultas de ventas

```javascript
// Ver ventas, de la mas reciente a la mas vieja
db.ventas.find().sort({ fecha: -1 }).pretty()

// Buscar por vendedor
db.ventas.find({ vendedor: "Maria Lopez" }).pretty()

// Buscar por factura
db.ventas.findOne({ factura: "F-2026-001" })

// Contar ventas
db.ventas.countDocuments()

// Resumen por vendedor con comision del 3 por ciento
db.ventas.aggregate([
  {
    $group: {
      _id: "$vendedor",
      unidades_vendidas: { $sum: 1 },
      total_facturado_rd: { $sum: "$monto_final_rd" },
      comision_3pct_rd: {
        $sum: { $multiply: ["$monto_final_rd", 0.03] }
      }
    }
  },
  { $sort: { total_facturado_rd: -1 } }
])

// Insertar una venta
db.ventas.insertOne({
  factura: "F-2026-001",
  chasis: "ABC123456789",
  cliente_cedula: "00112345678",
  vendedor: "Maria Lopez",
  monto_final_rd: 1750000,
  metodo_pago: "Contado",
  fecha: new Date()
})

// Actualizar metodo de pago por factura
db.ventas.updateOne(
  { factura: "F-2026-001" },
  { $set: { metodo_pago: "Financiado" } }
)

// Borrar por factura
db.ventas.deleteOne({ factura: "F-2026-001" })
```

Ojo: los ejemplos de `insertOne` crean datos en la base de verdad, y `deleteOne` los borra. Cambia los valores por unos de prueba antes de ejecutar.

## Respuestas y errores comunes

- `200`: la consulta o actualizacion salio bien.
- `201`: se creo el registro.
- `400`: los datos no pasan validacion, el ID esta mal formado o ya existe una cedula, chasis o factura.
- `404`: ese registro no existe o la URL no coincide.
- `500`: hubo un error interno.

Si Postman te tira `404`, revisa que el metodo este bien puesto, que el servidor siga prendido y que la URL tenga una sola barra despues del puerto, por ejemplo `http://localhost:3000/api/clientes`.
