import express from "express";
import { createUser } from "../resolvers/user/create-user.js";
import { getUsers } from "../resolvers/user/get-user.js";
import { deleteUser } from "../resolvers/user/delete-user.js";
import { updateUser } from "../resolvers/user/update-user.js";

export const userRouter = express.Router();

userRouter.get("/", getUsers);
userRouter.post("/", createUser);
userRouter.delete("/", deleteUser);
userRouter.put("/", updateUser);
