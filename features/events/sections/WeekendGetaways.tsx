
"use client";

import { useEventSearch } from "./EventSearchProvider";
import { useEventCity } from "../hooks/useEventCity";
import { useEffect, useState } from "react";
import axios from "axios";
import { ChevronDown } from "lucide-react";

import GetawayCard from "../components/GetawayCard";

import {
  getWeekendGetaways,
} from "../services/weekendGetaway.service";

import {
  mapWeekendGetaway,
  type WeekendGetawayCardData,
} from "../utils/weekendGetaway.mapper";

const INITIAL_EVENT_LIMIT = 6;

export default function WeekendGetaways() {
  const city = useEventCity();
  const search = useEventSearch();
  const [getaways, setGetaways] = useState<
    WeekendGetawayCardData[]
  >([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [retryCount, setRetryCount] = useState(0);

  const [showAll, setShowAll] = useState(false);

  // ==========================================
  // FETCH MULTI DAY EVENTS
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchGetaways = async () => {
      try {
        setLoading(true);
        setError("");

        const items = await getWeekendGetaways(
          1,
          20,
          controller.signal,
          city,
          search,
        );

        if (controller.signal.aborted) return;

        console.log(
          "[GETAWAYS] Received items:",
          items,
        );

        console.log(
          "[GETAWAYS] Received count:",
          items.length,
        );

        const mappedGetaways = items.map(
          mapWeekendGetaway,
        );

        console.log(
          "[GETAWAYS] Mapped cards:",
          mappedGetaways,
        );

        setGetaways(mappedGetaways);

        setShowAll(false);

      } catch (err) {
        if (
          axios.isCancel(err) ||
          controller.signal.aborted
        ) {
          return;
        }

        console.error(
          "[GETAWAYS] Fetch error:",
          err,
        );

        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
              "Unable to fetch destinations.",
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

    void fetchGetaways();

    return () => {
      controller.abort();
    };
  }, [city, search, retryCount]);

  // ==========================================
  // VISIBLE GETAWAYS
  // ==========================================

  const visibleGetaways = showAll
    ? getaways
    : getaways.slice(0, INITIAL_EVENT_LIMIT);

  const hasMoreGetaways =
    getaways.length > INITIAL_EVENT_LIMIT;

  console.log("[GETAWAYS] Render state:", {
    loading,
    error,
    total: getaways.length,
    visible: visibleGetaways.length,
  });

  // ==========================================
  // UI
  // ==========================================

  return (
    <section className="w-full min-w-0 px-2 md:px-6">

      {/* Section Heading */}

      <div className="mb-4">

        <h2 className="text-[24px] leading-[30px] font-bold tracking-[-0.5px] text-[#202020]">
          Explore Destinations & Discover Connections
        </h2>

        <p className="mt-[3px] text-[15px] leading-[20px] font-normal text-[#908B85]">
          Stay, meals & travel included — just show up
        </p>

      </div>

      {/* API Error */}

      {!loading && error && (
        <div className="rounded-[20px] border border-red-100 bg-red-50 p-6 text-center">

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
            className="mt-4 rounded-full bg-[#EE4D78] px-6 py-2.5 text-[12px] font-bold text-white"
          >
            Try Again
          </button>

        </div>
      )}

      {/* Empty State */}

      {!loading &&
        !error &&
        getaways.length === 0 && (
          <div className="rounded-[20px] border border-[#EEE8E4] bg-white p-8 text-center">

            <p className="text-[15px] font-semibold text-[#202020]">
              No destinations available
            </p>

            <p className="mt-2 text-[13px] text-[#908B85]">
              Check back soon for upcoming trips.
            </p>

          </div>
        )}

      {/* Weekend Getaway Cards */}

      {!error && (
        <div
          className="
            grid
            grid-flow-col
            auto-cols-[90%]
            gap-4
            overflow-x-auto
            overscroll-x-contain
            snap-x
            snap-mandatory
            pb-6
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            sm:auto-cols-[65%]
            md:auto-cols-[46%]
            xl:grid-flow-row
            xl:grid-cols-3
            xl:overflow-visible
            xl:snap-none
          "
        >

          {/* Loading Skeletons */}

          {loading &&
            Array.from({ length: 3 }).map(
              (_, index) => (
                <div
                  key={index}
                  className="min-w-0 animate-pulse snap-start overflow-hidden rounded-[24px] border border-[#EAE6E2] bg-white"
                >

                  <div className="h-[210px] w-full bg-[#EAE6E3] md:h-[230px]" />

                  <div className="space-y-4 p-4">

                    <div className="h-5 w-[80%] rounded-md bg-[#F1EEEA]" />

                    <div className="h-4 w-[60%] rounded-md bg-[#F1EEEA]" />

                    <div className="flex gap-2">

                      <div className="h-7 w-20 rounded-full bg-[#F1EEEA]" />

                      <div className="h-7 w-24 rounded-full bg-[#F1EEEA]" />

                    </div>

                    <div className="h-px w-full bg-[#EAE6E2]" />

                    <div className="flex items-center justify-between">

                      <div className="h-7 w-24 rounded-md bg-[#F1EEEA]" />

                      <div className="h-10 w-24 rounded-full bg-[#F1EEEA]" />

                    </div>

                  </div>

                </div>
              ),
            )}

          {/* Dynamic API Cards */}

          {!loading &&
            visibleGetaways.map((getaway) => (
              <div
                key={`${getaway.id}-${getaway.eventDateId}`}
                className="min-w-0 snap-start"
              >

                <GetawayCard getaway={getaway} />

              </div>
            ))}

        </div>
      )}

      {/* View More / View Less */}

      {!loading &&
        !error &&
        hasMoreGetaways && (
          <div className="mt-1 flex w-full items-center justify-center">

            <button
              type="button"
              aria-expanded={showAll}
              onClick={() =>
                setShowAll((prev) => !prev)
              }
              className="group flex cursor-pointer items-center gap-2 text-[15px] font-semibold text-[#D43D69] transition-colors duration-300 hover:text-[#B82D56]"
            >

              {showAll
                ? "View less"
                : `View more (${getaways.length - INITIAL_EVENT_LIMIT})`}

              <ChevronDown
                size={18}
                strokeWidth={2.2}
                className={`transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
              />

            </button>

          </div>
        )}

    </section>
  );
}
