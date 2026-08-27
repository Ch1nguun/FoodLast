"use client";

import { useEffect, useState } from "react";
import { Check, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

const SHIPPING = 0.99;

type CartItem = {
  foodId: string;
  foodName: string;
  price: number;
  image: string;
  ingredients: string;
  quantity: number;
};

export function OrderSheet() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"cart" | "order">("cart");
  const [items, setItems] = useState<CartItem[]>([]);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const loadCart = () => {
    setItems(JSON.parse(localStorage.getItem("cart") || "[]"));
  };

  useEffect(() => {
    loadCart();
    window.addEventListener("cart-updated", loadCart);
    return () => window.removeEventListener("cart-updated", loadCart);
  }, []);

  const itemsTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const total = items.length ? itemsTotal + SHIPPING : 0;
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const saveCart = (next: CartItem[]) => {
    localStorage.setItem("cart", JSON.stringify(next));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const changeQuantity = (foodId: string, quantity: number) => {
    let next = [...items];
    if (quantity <= 0) {
      next = next.filter((item) => item.foodId !== foodId);
    } else {
      next = next.map((item) =>
        item.foodId === foodId ? { ...item, quantity } : item,
      );
    }
    setItems(next);
    saveCart(next);
  };

  const removeItem = (foodId: string, name: string) => {
    const next = items.filter((item) => item.foodId !== foodId);
    setItems(next);
    saveCart(next);
    toast.success(`${name} removed from cart`);
  };

  const checkout = async () => {
    if (!items.length) {
      toast.error("Your cart is empty");
      return;
    }
    if (!address.trim()) {
      toast.error("Please enter your delivery address");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          totalPrice: total,
          foodOrderItems: items.map((item) => ({
            food: item.foodId,
            quantity: item.quantity,
          })),
          status: "PENDING",
          address: address.trim(),
        }),
      });

      if (!res.ok) throw new Error();

      setItems([]);
      saveCart([]);
      setAddress("");
      setOrderDone(true);
      setTab("order");
      toast.success("Order placed successfully");
    } catch {
      toast.error("Could not place order. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="relative flex size-10 items-center justify-center rounded-full bg-white text-black transition hover:bg-neutral-100">
        <ShoppingCart className="size-5" />
        {count > 0 && (
          <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
            {count}
          </span>
        )}
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full gap-0 border-0 bg-neutral-950 p-0 text-white sm:max-w-md"
      >
        <SheetHeader className="flex flex-row items-center justify-between space-y-0 border-b border-white/10 p-4">
          <SheetTitle className="flex items-center gap-2 text-lg font-semibold text-white">
            <ShoppingCart className="size-5" />
            Order detail
          </SheetTitle>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex size-8 items-center justify-center rounded-full bg-white/10"
          >
            <X className="size-4" />
          </button>
        </SheetHeader>

        <div className="flex flex-1 flex-col overflow-y-auto p-4">
          <div className="mb-5 grid grid-cols-2 rounded-full bg-neutral-800 p-1">
            <button
              type="button"
              onClick={() => setTab("cart")}
              className={`rounded-full py-2 text-sm font-medium ${
                tab === "cart" ? "bg-red-500 text-white" : "text-neutral-400"
              }`}
            >
              Cart
            </button>
            <button
              type="button"
              onClick={() => setTab("order")}
              className={`rounded-full py-2 text-sm font-medium ${
                tab === "order" ? "bg-red-500 text-white" : "text-neutral-400"
              }`}
            >
              Order
            </button>
          </div>

          {tab === "cart" ? (
            <>
              <section>
                <h3 className="mb-1 text-base font-semibold">My cart</h3>
                {items.length === 0 ? (
                  <p className="py-8 text-sm text-neutral-400">
                    Your cart is empty.
                  </p>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.foodId}
                      className="relative flex gap-3 border-b border-dashed border-neutral-700 py-4"
                    >
                      <button
                        type="button"
                        onClick={() => removeItem(item.foodId, item.foodName)}
                        className="absolute right-0 top-4 flex size-6 items-center justify-center rounded-full bg-red-500"
                      >
                        <X className="size-3.5" />
                      </button>

                      <div className="size-16 shrink-0 overflow-hidden rounded-xl bg-neutral-800">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.foodName}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1 pr-8">
                        <p className="truncate text-sm font-semibold text-red-400">
                          {item.foodName}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-neutral-400">
                          {item.ingredients}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                changeQuantity(item.foodId, item.quantity - 1)
                              }
                              className="flex size-7 items-center justify-center rounded-full border border-neutral-600"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="min-w-5 text-center text-sm">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                changeQuantity(item.foodId, item.quantity + 1)
                              }
                              className="flex size-7 items-center justify-center rounded-full bg-white text-black"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <p className="text-sm font-semibold">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </section>

              <section className="mt-6">
                <h3 className="mb-2 text-base font-semibold">
                  Delivery location
                </h3>
                <Textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Please share your complete address"
                  className="min-h-24 resize-none border-neutral-700 bg-neutral-900 text-white placeholder:text-neutral-500"
                />
              </section>

              <section className="mt-6">
                <h3 className="mb-3 text-base font-semibold">Payment info</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-neutral-300">
                    <span>Items</span>
                    <span>${itemsTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Shipping</span>
                    <span>
                      {items.length ? `${SHIPPING.toFixed(2)}$` : "$0.00"}
                    </span>
                  </div>
                  <div className="my-2 border-t border-dashed border-neutral-600" />
                  <div className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </section>

              <button
                type="button"
                disabled={!items.length || loading}
                onClick={checkout}
                className="mt-6 flex h-11 w-full items-center justify-center rounded-full bg-red-500 text-sm font-semibold disabled:opacity-50"
              >
                {loading ? "Placing order..." : "Checkout"}
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              {orderDone ? (
                <>
                  <div className="flex size-12 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                    <Check className="size-6" />
                  </div>
                  <p className="text-sm text-neutral-300">
                    Order placed successfully!
                  </p>
                </>
              ) : (
                <p className="text-sm text-neutral-400">
                  No orders yet. Checkout from your cart to place one.
                </p>
              )}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
