
"use client";

import {
  CATEGORY_FILTER_OPTIONS,
} from "../constants/categoryEvents.constants";

import type {
  CategoryFilterKey,
} from "../types/categoryEvents.types";

interface CategoryFiltersProps {
  activeFilter: CategoryFilterKey;
  onFilterChange: (filter: CategoryFilterKey) => void;
}

export default function CategoryFilters({
  activeFilter,
  onFilterChange,
}: CategoryFiltersProps) {
  return (
    <section className="w-full min-w-0">

      <div className="flex items-center gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-3">

        {CATEGORY_FILTER_OPTIONS.map((filter) => {
          const isActive = activeFilter === filter.key;

          return (
            <button
              key={filter.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => onFilterChange(filter.key)}
              className={`
                shrink-0 cursor-pointer whitespace-nowrap
                rounded-full border px-4 py-[10px]
                text-[13px] font-semibold
                transition-all duration-200
                sm:px-5 sm:text-[14px]
                ${
                  isActive
                    ? "border-[#202020] bg-[#202020] text-white"
                    : "border-[#EAE6E2] bg-white text-[#68645F] hover:border-[#202020]"
                }
              `}
            >
              {filter.label}
            </button>
          );
        })}

      </div>

    </section>
  );
}
