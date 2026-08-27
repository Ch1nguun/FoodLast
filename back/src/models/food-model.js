import mongoose from "mongoose";

const schema = mongoose.Schema;
const ObjectId = schema.ObjectId;

const foodSchema = new schema({
  id: ObjectId,
  foodName: String,
  price: Number,
  image: String,
  category: {
    type: ObjectId,
    ref: "category",
  },
  ingredients: String,
  createdAt: { type: Date, required: true, default: Date.now },
  updatedAt: { type: Date, required: true, default: Date.now },
});

export const foodModel = mongoose.model("food", foodSchema);
