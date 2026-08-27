"use client";

import Link from "next/link";
import { ChevronRight, MapPin, User } from "lucide-react";
import { OrderSheet } from "./orderSheet";

function NomNomLogo() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M10 22c0-1.5 1.2-3 3-3h2.5c.8-2.2 2.6-3.5 4.5-3.5 2.4 0 4.5 2 4.5 5v1.5H10V22z"
        fill="#EF4444"
      />
      <path
        d="M12 24.5h14c1.2 0 2 .8 2 2v1H10v-1c0-1.2.8-2 2-2z"
        fill="#EF4444"
      />
      <ellipse cx="22" cy="14.5" rx="5.5" ry="2.2" fill="#EF4444" />
      <path
        d="M22 8.5c0 0 .3-2.5 2.2-3.2"
        stroke="#EF4444"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8.5 26.5c1.2 3.5 4.2 5.5 8 5.5h5"
        stroke="#EF4444"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="9.5" cy="29" r="2.2" fill="#EF4444" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-black">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <NomNomLogo />
          <div className="leading-tight">
            <p className="text-lg font-bold tracking-tight">
              <span className="text-white">Nom</span>
              <span className="text-red-500">Nom</span>
            </p>
            <p className="text-[11px] font-medium text-violet-400 underline underline-offset-2">
              Swift delivery
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden h-10 items-center gap-2 rounded-full bg-white px-4 text-sm sm:flex"
          >
            <MapPin className="size-4 shrink-0 text-red-500" />
            <span className="whitespace-nowrap">
              <span className="font-medium text-red-500">Delivery address:</span>{" "}
              <span className="text-neutral-500">Add Location</span>
            </span>
            <ChevronRight className="size-4 shrink-0 text-neutral-400" />
          </button>

          <OrderSheet />

          <button
            type="button"
            aria-label="Account"
            className="flex size-10 items-center justify-center rounded-full bg-red-500 text-white transition hover:bg-red-600"
          >
            <User className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
