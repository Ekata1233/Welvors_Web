
"use client";

import { useState } from "react";

import {
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventTripItinerary,
} from "../utils/event-trip-itinerary.mapper";

import type {
  MappedTripItinerary,
} from "../utils/event-trip-itinerary.mapper";

import EventTripDayCard from "./EventTripDayCard";

// ======================================================
// ROUTE SUMMARY COMPONENT
// ======================================================

function TripRouteSummary({
  itinerary,
}: {
  itinerary: MappedTripItinerary;
}) {
  const {
    pickup,
    destination,
    drop,
    transportIcon,
    journeyThere,
    journeyBack,
    transportLabel,
  } = itinerary;

  return (
    <div className="w-full min-w-0 rounded-[22px] border border-[#EAE6E2] bg-white p-3 shadow-[0_5px_18px_rgba(0,0,0,0.04)] md:p-4">

      {/* MOBILE SCROLL / DESKTOP FULL WIDTH */}

      <div className="overflow-x-auto pb-1 [scrollbar-width:thin]">

        <div className="grid min-w-[590px] grid-cols-[minmax(145px,1fr)_minmax(45px,0.35fr)_minmax(120px,0.9fr)_minmax(45px,0.35fr)_minmax(145px,1fr)] items-center gap-2 lg:min-w-0 lg:gap-3">

          {/* ==========================================
              PICKUP LOCATION
          ========================================== */}

          <div className="h-full min-w-0 rounded-[17px] border border-[#F3B0C4] bg-[#FDF0F3] p-3">

            {pickup.mapsLink ? (
              <a
                href={pickup.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[11px] font-bold tracking-wide text-[#D63260] hover:underline"
              >
                📍 PICKUP · MAP
                <ArrowUpRight size={13} />
              </a>
            ) : (
              <p className="text-[11px] font-bold tracking-wide text-[#D63260]">
                📍 PICKUP
              </p>
            )}

            <h4 className="mt-1 text-[15px] leading-tight font-extrabold wrap-break-word text-[#202020] md:text-[17px]">
              {pickup.point ||
                pickup.city ||
                "Pickup"}
            </h4>

            {pickup.city &&
              pickup.city !== pickup.point && (
                <p className="mt-1 text-[12px] leading-4 text-[#716D67]">
                  {pickup.city}
                </p>
              )}

            {pickup.exactSpot && (
              <p className="mt-1 text-[11px] leading-4 text-[#908B85]">
                {pickup.exactSpot}
              </p>
            )}

            {pickup.time && (
              <p className="mt-1 text-[13px] font-bold text-[#908B85]">
                {pickup.time}
              </p>
            )}

          </div>

          {/* ==========================================
              OUTBOUND JOURNEY
          ========================================== */}

          <div className="flex min-w-0 flex-col items-center justify-center gap-1">

            <span className="text-[24px]">
              {transportIcon}
            </span>

            {journeyThere && (
              <span className="text-center text-[11px] font-semibold wrap-break-word text-[#908B85]">
                {journeyThere}
              </span>
            )}

            <div className="w-full border-t-2 border-dashed border-[#F3B0C4]" />

          </div>

          {/* ==========================================
              DESTINATION
          ========================================== */}

          <div className="min-w-0 text-center">

            <div className="flex flex-wrap items-center justify-center gap-1">

              <span className="text-[22px]">
                {destination.icon}
              </span>

              <h4 className="text-[17px] font-extrabold wrap-break-word text-[#D63260] md:text-[20px]">
                {destination.name ||
                  "Destination"}
              </h4>

            </div>

            {destination.area && (
              <p className="mt-1 text-[12px] font-medium text-[#908B85]">
                {destination.area}
              </p>
            )}

            {itinerary.stayNights > 0 && (
              <p className="mt-1 text-[12px] font-bold text-[#908B85]">
                {itinerary.stayNights}N
              </p>
            )}

          </div>

          {/* ==========================================
              RETURN JOURNEY
          ========================================== */}

          <div className="flex min-w-0 flex-col items-center justify-center gap-1">

            <span className="text-[24px]">
              {transportIcon}
            </span>

            {journeyBack && (
              <span className="text-center text-[11px] font-semibold wrap-break-word text-[#908B85]">
                {journeyBack}
              </span>
            )}

            <div className="w-full border-t-2 border-dashed border-[#F3B0C4]" />

          </div>

          {/* ==========================================
              DROP LOCATION
          ========================================== */}

          <div className="h-full min-w-0 rounded-[17px] border border-[#F3B0C4] bg-[#FDF0F3] p-3">

            <p className="text-[11px] font-bold tracking-wide text-[#D63260]">
              🏠 DROP
            </p>

            <h4 className="mt-1 text-[15px] leading-tight font-extrabold wrap-break-word text-[#202020] md:text-[17px]">
              {drop.point ||
                drop.city ||
                "Drop"}
            </h4>

            {drop.city &&
              drop.city !== drop.point && (
                <p className="mt-1 text-[12px] text-[#716D67]">
                  {drop.city}
                </p>
              )}

            {drop.time && (
              <p className="mt-1 text-[13px] font-bold text-[#908B85]">
                {drop.time}
              </p>
            )}

          </div>

        </div>

      </div>

      {/* TRANSPORT INFORMATION */}

      {(transportLabel || itinerary.vehicle) && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-center text-[12px] text-[#908B85]">

          <span>{transportIcon}</span>

          {transportLabel && (
            <span>{transportLabel}</span>
          )}

          {transportLabel &&
            itinerary.vehicle && (
              <span>·</span>
            )}

          {itinerary.vehicle && (
            <span>{itinerary.vehicle}</span>
          )}

        </div>
      )}

    </div>
  );
}

// ======================================================
// ITINERARY CONTENT
// ======================================================

function TripItineraryContent({
  itinerary,
}: {
  itinerary: MappedTripItinerary;
}) {

  // First day expanded by default.

  const [openDayIds, setOpenDayIds] =
    useState<string[]>(() =>
      itinerary.days[0]
        ? [itinerary.days[0].id]
        : [],
    );

  // ====================================================
  // CHECK IF ALL DAYS ARE EXPANDED
  // ====================================================

  const allExpanded =
    itinerary.days.length > 0 &&
    itinerary.days.every((day) =>
      openDayIds.includes(day.id),
    );

  // ====================================================
  // TOGGLE INDIVIDUAL DAY
  // ====================================================

  const handleToggleDay = (dayId: string) => {
    setOpenDayIds((previous) =>
      previous.includes(dayId)
        ? previous.filter(
            (id) => id !== dayId,
          )
        : [...previous, dayId],
    );
  };

  // ====================================================
  // EXPAND ALL / COLLAPSE ALL
  // ====================================================

  const handleToggleAll = () => {
    setOpenDayIds(
      allExpanded
        ? []
        : itinerary.days.map(
            (day) => day.id,
          ),
    );
  };

  const hasRoute = Boolean(
    itinerary.pickup.point ||
    itinerary.pickup.city ||
    itinerary.destination.name ||
    itinerary.drop.point ||
    itinerary.drop.city,
  );

  // ====================================================
  // RENDER ITINERARY
  // ====================================================

  return (
<section className="mx-auto w-full min-w-0 max-w-[1440px] space-y-4 lg:space-y-6">
      {/* ==============================================
          SECTION HEADER
      ============================================== */}

      <div className="flex flex-wrap items-end justify-between gap-3">

        <div className="min-w-0">

          <h2 className="text-[22px] leading-tight font-extrabold text-[#202020] lg:text-[25px]">
            Your trip, day by day 🗺️
          </h2>

          <p className="mt-1.5 text-[13px] leading-5 text-[#908B85] md:text-[14px]">

            {itinerary.summary}

            {itinerary.days.length > 0 &&
              " · Tap a day to open"}

          </p>

        </div>

        {itinerary.days.length > 0 && (
          <button
            type="button"
            onClick={handleToggleAll}
            className="shrink-0 cursor-pointer text-[13px] font-bold text-[#EE4D78] transition-colors hover:text-[#C8325B] md:text-[14px]"
          >
            {allExpanded
              ? "Collapse all"
              : "Expand all"}
          </button>
        )}

      </div>

      {/* ==============================================
          TRIP ROUTE SUMMARY
      ============================================== */}

      {hasRoute && (
        <TripRouteSummary
          itinerary={itinerary}
        />
      )}

      {/* ==============================================
          DYNAMIC DAY CARDS
      ============================================== */}

      {itinerary.days.length > 0 && (
  <div className="flex w-full min-w-0 flex-col gap-4 lg:gap-5">

    {itinerary.days.map((day) => (
      <EventTripDayCard
        key={day.id}
        day={day}
        isOpen={openDayIds.includes(day.id)}
        onToggle={() =>
          handleToggleDay(day.id)
        }
      />
    ))}

  </div>
)}

      {/* ==============================================
          ROOM SHARING
      ============================================== */}

      {(itinerary.roomSharing ||
        itinerary.stayDescription) && (

        <div className="flex items-center gap-3 rounded-[20px] border border-[#D7F0E1] bg-[#E7F7EF] p-4 md:gap-4 md:p-5">

          <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[15px] bg-white/70 text-[27px]">
            🛏️
          </div>

          <div className="min-w-0 flex-1">

            <h3 className="text-[16px] font-extrabold text-[#187D43] md:text-[18px]">
              Room sharing · every stay
            </h3>

            <p className="mt-1 text-[13px] leading-5 wrap-break-word text-[#397C59] md:text-[14px]">

              {[
                itinerary.roomSharing,
                itinerary.stayDescription,
              ]
                .filter(Boolean)
                .join(" · ")}

            </p>

          </div>

        </div>
      )}

    </section>
  );
}

// ======================================================
// MAIN EVENT TRIP ITINERARY COMPONENT
// ======================================================

export default function EventTripItinerary({
  event,
}: EventSectionProps) {

  // ONLY MULTI-DAY EVENTS.

  if (
    event.eventDurationType !== "MULTI_DAY"
  ) {
    return null;
  }

  const itinerary =
    mapEventTripItinerary(event);

  if (!itinerary) {
    return null;
  }

  const hasContent = Boolean(
    itinerary.days.length ||
    itinerary.pickup.point ||
    itinerary.pickup.city ||
    itinerary.destination.name ||
    itinerary.drop.point ||
    itinerary.drop.city ||
    itinerary.roomSharing ||
    itinerary.stayDescription,
  );

  if (!hasContent) {
    return null;
  }

  return (
    <TripItineraryContent
      key={`${event.id}-${event.eventDateId ?? ""}`}
      itinerary={itinerary}
    />
  );
}
