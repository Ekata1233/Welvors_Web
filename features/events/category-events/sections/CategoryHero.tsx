
"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import type {
  CategoryDetails,
} from "../types/categoryEvents.types";

interface CategoryHeroProps {
  category: CategoryDetails | null;
  fallbackImage?: string | null;
}

export default function CategoryHero({
  category,
  fallbackImage,
}: CategoryHeroProps) {
  const image = category?.imageUrl || fallbackImage;

  return (
    <section className="relative isolate h-[220px] w-full overflow-hidden bg-[#393431] sm:h-[240px] lg:h-[260px]">

      {/* Background Image */}
      {image && (
        <img
          src={image}
          alt={category?.label || "Event category"}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-black/25" />

      {/* Content */}
      <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-4 py-5 sm:px-6 lg:px-8 lg:py-6">

        {/* Back Button */}
        <Link
          href="/events"
          aria-label="Back to events"
          className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-white text-[#202020] shadow-md transition hover:bg-[#F3F0EC]"
        >
          <ChevronLeft size={26} strokeWidth={2.5} />
        </Link>

        {/* Category Information */}
        <div className="pb-1 sm:px-4">

          {category?.icon && (
            <div className="mb-2 text-[30px] leading-none">
              {category.icon}
            </div>
          )}

          <h1 className="text-[27px] leading-tight font-bold tracking-[-0.7px] text-white sm:text-[32px]">
            {category?.label || "Explore experiences"}
          </h1>

          <p className="mt-2 max-w-[650px] text-[13px] leading-relaxed text-white/90 sm:text-[15px]">
            {category?.description ||
              "Discover new experiences and meet new people."}
          </p>

        </div>

      </div>

    </section>
  );
}
