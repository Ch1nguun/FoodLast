import mongoose from "mongoose";

const Schema = mongoose.Schema;

const foodOrderItem = new Schema({
  food: {
    type: Schema.ObjectId,
    ref: "food",
  },
  quantity: Number,
});

const OrderSchema = new Schema({
  id: Schema.ObjectId,
  user: { type: Schema.Types.ObjectId, ref: "user" },
  totalPrice: Number,
  foodOrderItems: [foodOrderItem],
  status: {
    type: String,
    enum: ["PENDING", "CANCELED", "DELIVERED"],
    default: "PENDING",
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const orderModel = mongoose.model("order", OrderSchema);
