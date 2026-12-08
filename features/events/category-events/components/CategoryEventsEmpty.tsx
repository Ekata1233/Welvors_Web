
"use client";

import { CalendarSearch } from "lucide-react";

interface CategoryEventsEmptyProps {
  onReset: () => void;
  isFiltered: boolean;
}

export default function CategoryEventsEmpty({
  onReset,
  isFiltered,
}: CategoryEventsEmptyProps) {
  return (
    <div className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-[26px] border border-dashed border-[#EAE6E2] bg-[#FCFBFA] px-5 py-10 text-center">

      <div className="mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#FCE8EF]">

        <CalendarSearch
          size={32}
          strokeWidth={1.7}
          className="text-[#D43D69]"
        />

      </div>

      <h3 className="text-[20px] font-bold text-[#202020]">
        No events found
      </h3>

      <p className="mt-2 max-w-[340px] text-[14px] leading-relaxed text-[#908B85]">
        {isFiltered
          ? "No events match your selected filter. Try exploring other dates or budgets."
          : "There are no upcoming events in this category right now. Please check back later."}
      </p>

      {isFiltered && (
        <button
          type="button"
          onClick={onReset}
          className="mt-5 cursor-pointer rounded-full bg-[#202020] px-6 py-3 text-[13px] font-bold text-white transition hover:bg-[#353535]"
        >
          Clear filters
        </button>
      )}

    </div>
  );
}
