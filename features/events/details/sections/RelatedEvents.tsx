
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  UsersRound,
  ArrowUpRight,
  ImageOff,
} from "lucide-react";

import type {
  EventSectionProps,
  EventRelatedEvent,
} from "../types/event-details.types";

import {
  mapRelatedEventsData,
} from "../utils/event-details.mapper";

// ======================================================
// RELATED EVENT CARD
// ======================================================

function RelatedEventCard({
  item,
}: {
  item: EventRelatedEvent;
}) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const hasImage =
    Boolean(item.photoUrl) &&
    failedImage !== item.photoUrl;

  const eventUrl =
    `/events/${item.id}?eventDateId=${item.eventDateId}`;

  return (
    <Link
      href={eventUrl}
      className="group block min-w-0 overflow-hidden rounded-[22px] border border-[#EAE6E2] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-[#F3B7C7] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]"
    >

      {/* ================= EVENT IMAGE ================= */}

      <div className="relative h-[180px] w-full overflow-hidden bg-[#F4F1ED] sm:h-[200px]">

        {hasImage && item.photoUrl ? (
          <img
            src={item.photoUrl}
            alt={item.title}
            loading="lazy"
            onError={() =>
              setFailedImage(item.photoUrl)
            }
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">

            <ImageOff
              size={32}
              strokeWidth={1.5}
              className="text-[#B0AAA5]"
            />

          </div>
        )}

        {/* ================= DATE BADGE ================= */}

        {item.date && (
          <div className="absolute top-3 left-3 rounded-full border border-white/30 bg-black/35 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-[6px]">

            {item.date}

          </div>
        )}

        {/* ================= ARROW BUTTON ================= */}

        <div className="absolute top-3 right-3 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/90 text-[#202020] backdrop-blur-[6px] transition-colors duration-300 group-hover:bg-[#D63260] group-hover:text-white">

          <ArrowUpRight
            size={17}
            strokeWidth={2}
          />

        </div>

      </div>

      {/* ================= EVENT CONTENT ================= */}

      <div className="space-y-3 p-4">

        {/* ================= EVENT TITLE ================= */}

        {item.title && (
          <h3 className="line-clamp-2 text-[17px] leading-[23px] font-extrabold text-[#202020] transition-colors duration-200 group-hover:text-[#D63260]">

            {item.title}

          </h3>
        )}

        {/* ================= EVENT DATE ================= */}

        {(item.date || item.day) && (
          <div className="flex items-center gap-2">

            <CalendarDays
              size={15}
              strokeWidth={1.8}
              className="shrink-0 text-[#D63260]"
            />

            <span className="text-[12px] leading-[18px] font-medium text-[#716D67]">

              {[item.day, item.date]
                .filter(Boolean)
                .join(" · ")}

            </span>

          </div>
        )}

        {/* ================= EVENT TIME ================= */}

        {(item.startTime || item.endTime) && (
          <div className="flex items-center gap-2">

            <Clock3
              size={15}
              strokeWidth={1.8}
              className="shrink-0 text-[#D63260]"
            />

            <span className="text-[12px] leading-[18px] font-medium text-[#716D67]">

              {[item.startTime, item.endTime]
                .filter(Boolean)
                .join(" – ")}

            </span>

          </div>
        )}

        {/* ================= EVENT CAPACITY ================= */}

        {item.totalCapacity != null &&
          item.totalCapacity > 0 && (
            <div className="flex items-center gap-2">

              <UsersRound
                size={15}
                strokeWidth={1.8}
                className="shrink-0 text-[#D63260]"
              />

              <span className="text-[12px] leading-[18px] font-medium text-[#716D67]">

                {item.totalCapacity} guest capacity

              </span>

            </div>
          )}

        {/* ================= CARD FOOTER ================= */}

        <div className="flex items-center justify-between gap-2 border-t border-[#F0EDE9] pt-3">

          {/* EVENT STATUS */}

          {item.status === "PUBLISHED" &&
            item.eventDateStatus === "SCHEDULED" && (
              <span className="rounded-full bg-[#E5F6EE] px-2.5 py-1 text-[11px] font-bold text-[#148344]">

                Upcoming

              </span>
            )}

          {/* VIEW EVENT */}

          <span className="ml-auto inline-flex items-center gap-1 text-[12px] font-bold text-[#D63260]">

            View event

            <ArrowUpRight
              size={14}
              strokeWidth={2.2}
            />

          </span>

        </div>

      </div>

    </Link>
  );
}

// ======================================================
// MAIN RELATED EVENTS COMPONENT
// ======================================================

export default function EventRecommendations({
  event,
}: EventSectionProps) {

  // ====================================================
  // STEP 1 - GET DYNAMIC API DATA
  // ====================================================

  const { events } =
    mapRelatedEventsData(event);

  // ====================================================
  // STEP 2 - HIDE SECTION IF NO DATA
  // ====================================================

  if (events.length === 0) {
    return null;
  }

  // ====================================================
  // STEP 3 - RENDER RELATED EVENTS
  // ====================================================

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      <div className="mb-[14px]">

        <h2 className="text-[20px] leading-[26px] font-bold text-[#202020]">

          You Might Also Like ✨

        </h2>

        <p className="mt-1 text-[13px] leading-[18px] text-[#908B85]">

          Discover more experiences you may enjoy.

        </p>

      </div>

      {/* ================= RELATED EVENTS GRID ================= */}

      <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

       {events.map((item: EventRelatedEvent) => (
  <RelatedEventCard
    key={`${item.id}-${item.eventDateId}`}
    item={item}
  />
))}

      </div>

    </section>
  );
}
