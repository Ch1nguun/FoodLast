"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { FoodCard, FoodType } from "./foodCard";

export type CategoryType = {
  _id: string;
  categoryName: string;
  foodCount: number;
};

export const FoodList = ({ category }: { category: CategoryType }) => {
  const [foods, setFoods] = useState<FoodType[]>([]);

  const getFoods = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/category/${category._id}`,
      );
      if (!response.ok) throw new Error();
      const data = await response.json();
      setFoods(data.foods || []);
    } catch {
      toast.error(`Failed to load ${category.categoryName}`);
    }
  };

  useEffect(() => {
    getFoods();
  }, [category._id]);

  if (!foods.length) return null;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-900 capitalize">
          {category.categoryName}
        </h2>
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-neutral-900 px-1.5 text-[11px] font-medium text-white">
          {foods.length}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {foods.map((food) => (
          <FoodCard key={food._id} food={food} />
        ))}
      </div>
    </section>
  );
};
