import { userModel } from "../../models/user-model.js";

export const updateUser = async (req, res) => {
  const updatedUser = await userModel.findByIdAndUpdate(req.body.id, {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    password: req.body.password,
    role: req.body.role,
    address: req.body.address,
  });
  res.status(201).json(updatedUser);
};
