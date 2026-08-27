import { orderModel } from "../../models/order-model.js";

export const deleteOrder = async (req, res) => {
  const deletedOrder = await orderModel.findByIdAndDelete(req.body.id);
  res.status(201).json(deletedOrder);
};
