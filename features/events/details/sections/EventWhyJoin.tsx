
"use client";

import { useState } from "react";

import {
  MapPin,
  Clock3,
  ImageOff,
} from "lucide-react";

import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventWhyJoinData,
  mapEventTripPlaces,
} from "../utils/event-details.mapper";
import EventTripPlaceCard from "../components/EventTripPlaceCard";


// ======================================================
// EVENT WHY JOIN COMPONENT
// ======================================================

export default function EventWhyJoin({
  event,
}: EventSectionProps) {

  // ====================================================
  // STEP 1 - CHECK EVENT DURATION TYPE
  // ====================================================

  const isSingleDay =
    event.eventDurationType === "SINGLE_DAY";

  const isMultiDay =
    event.eventDurationType === "MULTI_DAY";

  // ====================================================
  // STEP 2 - COMMON DYNAMIC BENEFITS AND VENUE
  // ====================================================

  const {
    benefits,
    venue,
  } = mapEventWhyJoinData(event);

  // ====================================================
  // STEP 3 - MULTI DAY TRIP PLACES
  // ====================================================

  const tripPlaces = mapEventTripPlaces(event);

  // ====================================================
  // STEP 4 - VENUE IMAGE ERROR STATE
  // ====================================================

  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const hasVenuePhoto = Boolean(
    venue?.photoUrl &&
      failedImage !== venue.photoUrl,
  );

  // ====================================================
  // STEP 5 - CHECK AVAILABLE DATA
  // ====================================================

  const hasBenefits =
    benefits.length > 0;

  const hasSingleDayVenue =
    isSingleDay && Boolean(venue);

  const hasMultiDayPlaces =
    isMultiDay && tripPlaces.length > 0;

  // ====================================================
  // STEP 6 - EMPTY DATA HANDLING
  // ====================================================

  if (
    !hasBenefits &&
    !hasSingleDayVenue &&
    !hasMultiDayPlaces
  ) {
    return null;
  }

  // ====================================================
  // STEP 7 - RENDER SECTION
  // ====================================================

  return (

    <section className="w-full min-w-0 space-y-3">

      {/* ================================================
          COMMON SECTION HEADING
          SINGLE DAY + MULTI DAY
      ================================================ */}

      <h2 className="text-[20px] leading-tight font-bold text-[#202020]">

        {isMultiDay
          ? "Why join this trip 💗"
          : "Why join this event 💗"}

      </h2>

      {/* ================================================
          COMMON BENEFITS SECTION
          SINGLE DAY + MULTI DAY
      ================================================ */}

      {hasBenefits && (

        <div className="grid grid-cols-2 gap-2">

          {benefits.map((benefit) => (

            <div
              key={benefit.id}
              className="flex min-h-[44px] min-w-0 items-center gap-3 rounded-[14px] bg-[#FDF2F5] px-3 py-2 transition-colors duration-300 hover:bg-[#FDE4E9]"
            >

              {/* Dynamic Benefit Emoji */}

              <span
                aria-hidden="true"
                className="shrink-0 text-[17px]"
              >

                {benefit.icon}

              </span>

              {/* Dynamic Benefit Title */}

              <span className="min-w-0 break-words text-[12px] leading-[17px] font-semibold text-[#202020] md:text-[14px]">

                {benefit.title}

              </span>

            </div>

          ))}

        </div>

      )}

      {/* ================================================
          SINGLE DAY EVENT - VENUE PREVIEW CARD

          Existing horizontal card design.
          Only display for SINGLE_DAY.
      ================================================ */}

      {isSingleDay && venue && (

        <article className="flex min-h-[120px] min-w-0 overflow-hidden rounded-[22px] border border-[#EAE6E2] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.06)]">

          {/* ================= VENUE IMAGE ================= */}

          <div className="relative w-[105px] shrink-0 overflow-hidden bg-[#F4F1ED] sm:w-[125px]">

            {hasVenuePhoto && venue.photoUrl ? (

              <img
                src={venue.photoUrl}
                alt={venue.venueName || "Event venue"}
                loading="lazy"
                onError={() =>
                  setFailedImage(venue.photoUrl)
                }
                className="absolute inset-0 h-full w-full object-cover"
              />

            ) : (

              <div className="absolute inset-0 flex items-center justify-center bg-[#F4F1ED]">

                <ImageOff
                  size={28}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#B5AEA7]"
                />

              </div>

            )}

          </div>

          {/* ================= VENUE CONTENT ================= */}

          <div className="flex min-w-0 flex-1 flex-col justify-center px-3 py-3">

            {/* ================= VENUE NAME ================= */}

            {venue.venueName && (

              <h3 className="text-[16px] leading-tight font-bold break-words text-[#202020]">

                {venue.venueName}

              </h3>

            )}

            {/* ================= VENUE ADDRESS ================= */}

            {venue.fullAddress && (

              <div className="mt-[5px] flex items-start gap-[5px]">

                <MapPin
                  size={13}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="mt-[2px] shrink-0 text-[#EE4D78]"
                />

                <p className="min-w-0 break-words text-[12px] leading-[17px] font-semibold text-[#EE4D78]">

                  {venue.fullAddress}

                </p>

              </div>

            )}

            {/* ================= EVENT TIME ================= */}

            {venue.time && (

              <div className="mt-[4px] flex items-center gap-[5px]">

                <Clock3
                  size={13}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="shrink-0 text-[#EE4D78]"
                />

                <p className="text-[12px] leading-[17px] font-semibold text-[#EE4D78]">

                  {venue.time}

                </p>

              </div>

            )}

            {/* ================= EVENT ABOUT ================= */}

            {venue.about && (

              <p className="mt-[6px] text-[13px] leading-[18px] break-words text-[#908B85]">

                {venue.about}

              </p>

            )}

            {/* ================= VENUE TAGS ================= */}

            {venue.tags.length > 0 && (

              <div className="mt-2 flex flex-wrap items-center gap-[6px]">

                {venue.tags.map((tag) => (

                  <span
                    key={tag}
                    className="inline-flex max-w-full items-center rounded-full bg-[#F4F1ED] px-2 py-1 text-[11px] leading-[15px] font-semibold break-words text-[#202020]"
                  >

                    {tag}

                  </span>

                ))}

              </div>

            )}

          </div>

        </article>

      )}

      {/* ================================================
          MULTI DAY EVENT - TRIP PLACE CARDS

          Directly below the common benefits section.
          No additional heading.
          No additional place count badge.
          Only display for MULTI_DAY.
      ================================================ */}

      {hasMultiDayPlaces && (

        <div className="grid w-full min-w-0 grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">

          {tripPlaces.map((place, index) => (

            <EventTripPlaceCard
              key={place.id}
              place={place}
              index={index}
              totalPlaces={tripPlaces.length}
            />

          ))}

        </div>

      )}

    </section>

  );

}
