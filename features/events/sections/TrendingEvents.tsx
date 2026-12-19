
"use client";

import { useEventSearch } from "./EventSearchProvider";
import { useEventCity } from "../hooks/useEventCity";
import { useEffect, useState } from "react";
import axios from "axios";
import { ChevronDown } from "lucide-react";

import TrendingEventCard from "../components/TrendingEventCard";

import { getTrendingEvents } from "../services/trendingEvent.service";

import type { TrendingEvent } from "../types/event.types";

const INITIAL_EVENT_LIMIT = 6;

export default function TrendingEvents() {
  const city = useEventCity();
  const search = useEventSearch();
  const [events, setEvents] = useState<TrendingEvent[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [retryCount, setRetryCount] = useState(0);

  const [showAll, setShowAll] = useState(false);

  /* ------------------------------------------------------------------------ */
  /*                              VISIBLE EVENTS                              */
  /* ------------------------------------------------------------------------ */

  const visibleEvents = showAll
    ? events
    : events.slice(0, INITIAL_EVENT_LIMIT);

  const hasMoreEvents =
    events.length > INITIAL_EVENT_LIMIT;

  /* ------------------------------------------------------------------------ */
  /*                              FETCH EVENTS                                */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    const controller = new AbortController();

    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getTrendingEvents(
          1,
          20,
          controller.signal,
          city,
          search,
        );

        if (controller.signal.aborted) return;

        setEvents(data);
        setShowAll(false);

      } catch (err) {
        if (
          axios.isCancel(err) ||
          controller.signal.aborted
        ) {
          return;
        }

        console.error("Trending events API error:", err);

        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
              "Unable to fetch events."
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

    void fetchEvents();

    return () => {
      controller.abort();
    };
  }, [city, search, retryCount]);

  /* ------------------------------------------------------------------------ */
  /*                                  UI                                      */
  /* ------------------------------------------------------------------------ */

  return (
    <section className="w-full min-w-0 px-2 md:px-6">

      {/* Section Heading */}

      <div className="mb-[18px]">

        <h2 className="text-[24px] leading-[30px] font-bold tracking-[-0.5px] text-[#202020]">
          Trending events
        </h2>

        <p className="mt-[3px] text-[15px] leading-[20px] font-normal text-[#908B85]">
          Discover experiences and meet new people.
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

      {!loading && !error && events.length === 0 && (
        <div className="rounded-[20px] border border-[#eee8e4] bg-white px-5 py-12 text-center">

          <h3 className="text-[15px] font-bold text-[#202020]">
            No events available
          </h3>

          <p className="mt-2 text-[12px] text-[#908B85]">
            Check back soon for upcoming experiences.
          </p>

        </div>
      )}

      {/* Events Grid */}

      {(loading || (!error && events.length > 0)) && (
        <>

          <div
            className="
              grid
              grid-flow-col
              auto-cols-[85%]
              gap-4
              overflow-x-auto
              overscroll-x-contain
              snap-x
              snap-mandatory
              pb-6
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              sm:auto-cols-[48%]
              xl:grid-flow-row
              xl:grid-cols-3
              xl:overflow-visible
              xl:snap-none
            "
          >

            {/* Loading Skeletons */}

            {loading &&
              Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="relative aspect-[5/6] w-full min-w-0 animate-pulse overflow-hidden rounded-[24px] bg-[#eae6e3] xl:aspect-square xl:rounded-[32px]"
                >

                  <div className="absolute left-4 top-4 h-7 w-[65%] rounded-full bg-white/50" />

                  <div className="absolute right-4 top-4 h-10 w-10 rounded-full bg-white/60" />

                  <div className="absolute inset-x-0 bottom-0 space-y-3 p-5">

                    <div className="h-6 w-[35%] rounded-full bg-white/50" />

                    <div className="h-7 w-[85%] rounded-lg bg-white/60" />

                    <div className="h-4 w-[70%] rounded bg-white/50" />

                    <div className="h-6 w-[45%] rounded bg-white/60" />

                  </div>

                </div>
              ))}

            {/* Dynamic API Events */}

            {!loading &&
              visibleEvents.map((event) => (
                <div
                  key={event.id}
                  className="min-w-0 snap-start"
                >

                  <TrendingEventCard event={event} />

                </div>
              ))}

          </div>

          {/* View More / View Less */}

          {!loading && !error && hasMoreEvents && (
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
                  : `View more (${events.length - INITIAL_EVENT_LIMIT})`}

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

        </>
      )}

    </section>
  );
}
