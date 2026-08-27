import { userModel } from "../../models/user-model.js";

export const createUser = async (req, res) => {
  const body = req.body;
  const newUser = await userModel.create({
    name: body.name,
    email: body.email,
    phone: body.phone,
    password: body.password,
    role: body.role,
    address: body.address,
  });

  res.status(201).json({
    message: "amjilltai hereglegch vvslee",
    user: newUser,
  });
};
