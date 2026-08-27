import { userModel } from "../../models/user-model.js";

export const getUsers = async (req, res) => {
  const dbUsers = await userModel.find();
  res.status(200).json(dbUsers);
};
