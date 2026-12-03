
"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import CategoryCard from "../components/CategoryCard";

import { getEventCategories } from "../services/eventCategory.service";

import type { EventCategory } from "../types/event.types";

export default function EventCategories() {
  const [categories, setCategories] = useState<EventCategory[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [retryCount, setRetryCount] = useState(0);

  /* ------------------------------------------------------- */
  /*                 FETCH EVENT CATEGORIES                  */
  /* ------------------------------------------------------- */

  useEffect(() => {
    const controller = new AbortController();

    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEventCategories(
          1,
          20,
          controller.signal
        );

        if (controller.signal.aborted) return;

        setCategories(data);
      } catch (err) {
        if (
          axios.isCancel(err) ||
          controller.signal.aborted
        ) {
          return;
        }

        console.error(
          "Event categories API error:",
          err
        );

        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
              "Unable to load event categories."
          );
        } else if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchCategories();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  /* ------------------------------------------------------- */
  /*                   CATEGORY SELECTION                    */
  /* ------------------------------------------------------- */

  const handleCategoryClick = (categoryId: string) => {
    const nextCategory =
      selectedCategory === categoryId
        ? null
        : categoryId;

    setSelectedCategory(nextCategory);

    console.log("Selected category:", nextCategory);
  };

  /* ------------------------------------------------------- */
  /*                          UI                             */
  /* ------------------------------------------------------- */

  return (
    <section className="w-full min-w-0 px-2 md:px-6">

      {/* Section Heading */}
      <div className="mb-[18px]">
        <h2 className="text-[24px] leading-[30px] font-bold tracking-[-0.5px] text-[#202020]">
          Explore experiences
        </h2>

        <p className="mt-[3px] text-[15px] leading-[20px] font-normal text-[#908B85]">
          Find your vibe. Meet your people.
        </p>
      </div>

      {/* API Error */}
      {!loading && error && (
        <div className="mb-5 rounded-[16px] border border-red-100 bg-red-50 p-5 text-center">

          <p
            role="alert"
            className="text-[13px] font-medium text-red-600"
          >
            {error}
          </p>

          <button
            type="button"
            onClick={() =>
              setRetryCount((prev) => prev + 1)
            }
            className="mt-3 rounded-full bg-[#EE4D78] px-5 py-2 text-[12px] font-semibold text-white"
          >
            Try Again
          </button>

        </div>
      )}

      {/* Empty Categories */}
      {!loading && !error && categories.length === 0 && (
        <div className="rounded-[16px] border border-[#eee8e4] bg-white py-10 text-center">

          <p className="text-[14px] font-semibold text-[#202020]">
            No categories available
          </p>

          <p className="mt-1 text-[12px] text-[#908B85]">
            Please check back later.
          </p>

        </div>
      )}

      {/* Category Cards */}
      {(loading || (!error && categories.length > 0)) && (
        <div
          className="
            grid
            grid-flow-col
            grid-rows-2
            auto-cols-[calc((100%_-_12px)/1.75)]
            gap-3
            overflow-x-auto
            overscroll-x-contain
            snap-x
            snap-mandatory
            pt-1
            pb-8
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            xl:grid-flow-row
            xl:grid-cols-8
            xl:grid-rows-1
            xl:overflow-visible
            xl:snap-none
          "
        >

          {/* Loading Skeleton */}
          {loading &&
            Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="min-w-0 snap-start"
              >
                <div className="relative h-[160px] w-full animate-pulse overflow-hidden rounded-[24px] bg-white shadow-sm">

                  <div className="h-[80px] w-full bg-[#eae6e3]" />

                  <div className="absolute left-[12px] top-[60px] h-[36px] w-[36px] rounded-[12px] bg-[#f4f0ed]" />

                  <div className="space-y-2 px-3 pt-[22px]">

                    <div className="h-[13px] w-[75%] rounded bg-[#eae6e3]" />

                    <div className="h-[9px] w-full rounded bg-[#f0ece9]" />

                    <div className="h-[9px] w-[65%] rounded bg-[#f0ece9]" />

                  </div>

                </div>
              </div>
            ))}

          {/* Dynamic API Categories */}
          {!loading &&
            categories.map((category) => (
              <div
                key={category.id}
                className="min-w-0 snap-start"
              >
                <CategoryCard
                  category={category}
                  isSelected={
                    selectedCategory === category.id
                  }
                  onClick={handleCategoryClick}
                />
              </div>
            ))}

        </div>
      )}

    </section>
  );
}
