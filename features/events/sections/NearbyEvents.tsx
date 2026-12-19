
"use client";

import { useEventSearch } from "./EventSearchProvider";
import { useEventCity } from "../hooks/useEventCity";
import { useEffect, useState } from "react";

import EventCard from "../components/EventCard";


import {
  mapNearbyEvent,
  type NearbyEventCardData,
} from "../utils/nearby-event.mapper";
import { getNearbyEvents } from "../services/nearby-event.service";
import { ChevronDown } from "lucide-react";

export default function NearbyEvents() {
  const city = useEventCity();
  const search = useEventSearch();
  const [events, setEvents] = useState<
    NearbyEventCardData[]
  >([]);
const [showAll, setShowAll] = useState(false);

const INITIAL_EVENT_LIMIT = 6;

const visibleEvents = showAll
  ? events
  : events.slice(0, INITIAL_EVENT_LIMIT);
  const [totalEvents, setTotalEvents] =
    useState(0);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  // ==========================================
  // FETCH WEEKEND EVENTS
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchNearbyEvents = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getNearbyEvents(
          1,
          20,
          controller.signal,
          city,
          search,
        );

        if (controller.signal.aborted) {
          return;
        }

        const mappedEvents =
          data.items.map(mapNearbyEvent);

        setEvents(mappedEvents);

        setTotalEvents(
          data.pagination.total,
        );
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        console.error(
          "[NEARBY EVENTS] Fetch error:",
          error,
        );

        setError(
          "Unable to load events. Please try again later.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void fetchNearbyEvents();

    return () => {
      controller.abort();
    };
  }, [city, search]);

  // ==========================================
  // HIDE SECTION WHEN NO EVENTS
  // ==========================================

  if (
    !isLoading &&
    !error &&
    events.length === 0
  ) {
    return null;
  }

  return (
    <section className="w-full min-w-0 px-2 md:px-6">

      {/* Section Heading */}

      <div className="mb-4">

        <h2 className="text-[22px] leading-[28px] font-bold tracking-[-0.4px] text-[#202020] md:text-[24px] md:leading-[30px]">

          Near you this week

        </h2>

        <p className="mt-1 text-[14px] leading-[20px] text-[#908B85] md:text-[15px]">

          {isLoading
            ? "Finding upcoming events..."
            : error
              ? "Events currently unavailable"
              : `${totalEvents} ${
                  totalEvents === 1
                    ? "event"
                    : "events"
                } this weekend`}

        </p>

      </div>

      {/* Loading State */}

      {isLoading && (
        <div className="grid grid-flow-col auto-cols-[90%] gap-[18px] overflow-x-auto overscroll-x-contain snap-x snap-mandatory pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:snap-start sm:auto-cols-[65%] md:auto-cols-[46%] lg:auto-cols-[calc((100%_-_54px)/3.05)]">

          {Array.from(
            { length: 3 },
            (_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-[24px] border border-[#EAE6E2] bg-white"
              >

                <div className="h-[210px] w-full bg-[#F1EEEA]" />

                <div className="space-y-3 p-4">

                  <div className="h-5 w-3/4 rounded-md bg-[#F1EEEA]" />

                  <div className="h-4 w-1/2 rounded-md bg-[#F1EEEA]" />

                  <div className="h-4 w-2/3 rounded-md bg-[#F1EEEA]" />

                  <div className="h-9 w-full rounded-full bg-[#F1EEEA]" />

                </div>

              </div>
            ),
          )}

        </div>
      )}

      {/* Error State */}

      {!isLoading && error && (
        <div className="rounded-[18px] border border-[#EAE6E2] bg-[#FDFDFC] p-5">

          <p className="text-[14px] text-[#908B85]">

            {error}

          </p>

        </div>
      )}

      {/* Event Cards */}

      {/* Event Cards */}

{!isLoading && !error && (
  <>
    <div className="grid grid-flow-col auto-cols-[90%] gap-[18px] overflow-x-auto overscroll-x-contain snap-x snap-mandatory pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:snap-start sm:auto-cols-[65%] md:auto-cols-[46%] lg:auto-cols-[calc((100%_-_54px)/3.05)]">

      {visibleEvents.map((event) => (
        <EventCard
          key={`${event.id}-${event.eventDateId}`}
          event={event}
        />
      ))}

    </div>

    {/* View More / View Less */}

    {events.length > INITIAL_EVENT_LIMIT && (
      <div className="mt-6 flex w-full items-center justify-center">

        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll((prev) => !prev)}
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
