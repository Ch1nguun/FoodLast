import { orderModel } from "../../models/order-model.js";

export const updateOrder = async (req, res) => {
  const updatedOrder = await orderModel.findByIdAndUpdate(req.body.id, {
    user: req.body.user,
    totalPrice: req.body.totalPrice,
    foodOrderItems: req.body.foodOrderItems,
    status: req.body.status,
  });
  res.status(201).json(updatedOrder);
};
