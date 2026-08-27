import { categoryModel } from "../../models/category-model.js";

export const updateCategory = async (req, res) => {
  const updatedCategory = await categoryModel.findByIdAndUpdate(req.body.id, {
    categoryName: req.body.categoryName,
  });
  res.status(201).json(updatedCategory);
};
