"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { AdminFoodList } from "./adminFoodList";
export type CategoryType = {
  categoryName: string;
  _id: string;
  foodCount: number;
};

export const FoodMenu = () => {
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [totalFoods, setTotalFoods] = useState(0);
  const [categgoryName, setCategoryName] = useState("");

  const getCategory = async () => {
    try {
      const res = await fetch("http://localhost:8000/category");
      const data = await res.json();
      setCategories(data.categories);
      setTotalFoods(data.allFoodCount);
    } catch {
      toast.error("Failed to load categories");
    }
  };

  const createCategory = async () => {
    if (!categgoryName.trim()) {
      toast.error("Enter a category name");
      return;
    }
    try {
      const res = await fetch("http://localhost:8000/category", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          categoryName: categgoryName,
        }),
      });
      if (!res.ok) throw new Error();
      toast.success("Category created");
      getCategory();
      setCategoryName("");
    } catch {
      toast.error("Failed to create category");
    }
  };

  const deleteCategory = async (categoryId: string) => {
    try {
      const res = await fetch("http://localhost:8000/category", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: categoryId,
        }),
      });
      if (!res.ok) throw new Error();
      toast.success("Category deleted");
      getCategory();
    } catch {
      toast.error("Failed to delete category");
    }
  };

  useEffect(() => {
    getCategory();
  }, []);
  return (
    <main className="w-full p-6 flex flex-col gap-6 pr-10 bg-gray-100">
      <div className="w-9 h-9 rounded-full bg-pink-400 self-end"></div>

      <div className="flex flex-col gap-4 bg-white rounded-lg p-6 ">
        <h1 className="text-2xl font-semibold tracking-tight">
          Dishes category
        </h1>

        <div className="flex flex-wrap gap-2 items-center">
          <div className="px-4 py-2 border border-red-400 rounded-full">
            All dishes{" "}
            <span className="text-white bg-black rounded-full px-2.5 py-1 font-semibold text-sm">
              {totalFoods}
            </span>
          </div>
          {categories.map((category, index) => (
            <button
              key={index}
              className="border border-gray-200 text-[14px] text-black uppercase rounded-full flex items-center gap-2 font-medium px-4 py-2"
            >
              {category.categoryName}
              <div className="text-white bg-black rounded-full px-2.5 py-1 font-semibold text-sm">
                {category.foodCount}
              </div>
            </button>
          ))}

          <Dialog>
            <DialogTrigger>
              <div className="flex items-center justify-center h-8 w-8 bg-red-500 text-white text-2xl rounded-full ">
                +
              </div>
            </DialogTrigger>
            <DialogContent>
              <div className="flex flex-col">
                <input
                  onChange={(e) => setCategoryName(e.target.value)}
                  value={categgoryName}
                />
                <button onClick={() => createCategory()}>Add category</button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      {categories.map((category) => {
        return (
          <AdminFoodList
            key={category._id}
            category={category}
            getCategory={() => getCategory()}
          />
        );
      })}
    </main>
  );
};
