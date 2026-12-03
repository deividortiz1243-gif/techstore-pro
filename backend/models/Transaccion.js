const mongoose = require('mongoose');
const { Schema } = mongoose;

const transaccionSchema = new Schema(
  {
    wompiReference: {
      type: String,
      required: true,
      unique: true
    },
    amountInCents: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'COP'
    },
    status: {
      type: String,
      default: 'PENDING',
      enum: ['PENDING', 'APPROVED', 'DECLINED', 'VOIDED', 'ERROR']
    },
    wompiTransactionId: {
      type: String,
      default: null
    },
    orden: {
      type: Schema.Types.ObjectId,
      ref: 'Orden',
      default: null
    },
    pendingOrderData: {
      usuario: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
      },
      // Almacena los ítems tal cual llegan del frontend/Postman ({ id, cantidad }, etc.)
      // sin exigir el esquema completo de Producto al generar la firma
      productos: {
        type: [Schema.Types.Mixed],
        default: []
      },
      total: {
        type: Number,
        required: true
      }
    }
  },
  { timestamps: true }
);

const Transaccion = mongoose.model('Transaccion', transaccionSchema);
module.exports = Transaccion;