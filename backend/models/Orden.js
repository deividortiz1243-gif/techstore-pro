const mongoose = require('mongoose');
const { Schema } = mongoose;

const ordenSchema = new Schema(
  {
    // Usuario que realizó la orden
    usuario: {
      type: Schema.Types.ObjectId,
      ref: 'Usuario',
      required: true
    },
    // Arreglo de productos con referencia al modelo Producto y cantidad
    productos: [
      {
        producto: {
          type: Schema.Types.ObjectId,
          ref: 'Producto',
          required: true
        },
        cantidad: {
          type: Number,
          required: true,
          min: 1
        }
      }
    ],
    // Total de la orden
    total: {
      type: Number,
      required: true,
      min: 0
    },
    // Identificadores de Wompi para trazabilidad del pago
    wompiTransactionId: {
      type: String
    },
    wompiReference: {
      type: String
    },
    // Estado del ciclo de vida de la orden
    estado: {
      type: String,
      default: 'pendiente',
      enum: ['pendiente', 'PAGO_CONFIRMADO', 'procesando', 'enviado', 'entregado']
    }
  },
  { timestamps: true } // Agrega createdAt y updatedAt automáticamente
);

const Orden = mongoose.model('Orden', ordenSchema);
module.exports = Orden;