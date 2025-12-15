import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ['pending', 'shipped'],
      default: 'pending',
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
  },
  { timestamps: true }
);

const Order = mongoose.model('Order', orderSchema);

export default Order;