import { foodModel } from "../../models/food-model.js";

export const updateFood = async (req, res) => {
  const updatedFood = await foodModel.findByIdAndUpdate(req.body.id, {
    foodName: req.body.foodName,
    price: req.body.price,
    image: req.body.image,
    ingredients: req.body.ingredients,
    category: req.body.category,
  });
  res.status(201).json(updatedFood);
};
