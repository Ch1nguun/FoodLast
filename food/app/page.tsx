"use client";
import { useEffect, useState } from "react";
import { CategoryType, FoodList } from "./_components/foodList";
import { Header } from "./_components/header";
import { toast } from "sonner";

export default function Home() {
  const [categories, setCategories] = useState<CategoryType[]>([]);

  const getCategories = async () => {
    try {
      const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/category");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCategories(data.categories || []);
    } catch {
      toast.error("Failed to load menu");
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />

      <section className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(239,68,68,0.35),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.08),_transparent_45%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-4 py-16 sm:px-6 sm:py-20">
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Fresh food, delivered fast
          </h1>
          <p className="max-w-md text-base leading-relaxed text-neutral-300">
            Browse categories and pick your next meal from the real menu.
          </p>
        </div>
      </section>

      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6">
        {categories.length === 0 ? (
          <p className="text-sm text-neutral-500">Loading menu...</p>
        ) : (
          categories.map((category) => (
            <FoodList key={category._id} category={category} />
          ))
        )}
      </main>
    </div>
  );
}
