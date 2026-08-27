"use client";

import { FoodDetailDialog } from "./foodDetailDialog";

export type FoodType = {
  _id: string;
  foodName: string;
  price: number;
  image: string;
  ingredients: string;
};

export const FoodCard = ({ food }: { food: FoodType }) => {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        {food.image ? (
          <img
            src={food.image}
            alt={food.foodName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-neutral-400">
            No image
          </div>
        )}
        <FoodDetailDialog food={food} />
      </div>
      <div className="flex flex-col gap-1.5 p-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-red-500">
            {food.foodName}
          </h3>
          <p className="shrink-0 text-base font-semibold text-neutral-900">
            ${Number(food.price).toFixed(2)}
          </p>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-neutral-800">
          {food.ingredients}
        </p>
      </div>
    </div>
  );
};
