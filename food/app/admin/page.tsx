"use client";

import { FoodMenu } from "./_components/foodMenu";

export default function AdminPage() {
  return (
    <div className="w-full flex">
      <div className="w-[205px] bg-white h-screen px-5 py-9 flex flex-col gap-10 border border-gray-200">
        <div className="text-2xl font-bold">Nom Nom </div>
        <div className="flex flex-col gap-6">
          <div className="bg-black text-white rounded-full py-2.5 px-9">
            Food Menu
          </div>
          <div className="py-2.5 px-9">Orders</div>
        </div>
      </div>
      <FoodMenu />
    </div>
  );
}
