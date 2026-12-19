"use client";

import { useEventPricing } from "@/features/events/utils/EventPricingProvider";
import Link from "next/link";

import {
  ArrowRight,
  CalendarDays,
  Clock3,
} from "lucide-react";

import OrganizerImage from "./OrganizerImage";

import type {
  OrganizerUpcomingTrip,
} from "../types/organizer-profile.types";

import {
  formatOrganizerPrice,
  formatOrganizerDateRange,
  formatOrganizerTime,
  formatOrganizerLabel,
} from "../utils/organizer-profile.utils";

type OrganizerTripCardProps = {
  trip: OrganizerUpcomingTrip;
};

export default function OrganizerTripCard({
  trip,
}: OrganizerTripCardProps) {

  const isMultiDay =
    trip.eventDurationType === "MULTI_DAY";

  const display = useEventPricing({ ...trip, ...trip.pricing });
  const pricing = display.category
    ? { ...trip.pricing, ...display, priceLabel: display.isFallback ? "Reference price" : "Ticket price" }
    : trip.pricing;

  const availability = trip.availability;

  const journey = trip.journey;

  const dateLabel = formatOrganizerDateRange(
    trip.startDateTime,
    trip.endDateTime,
    trip.timezone,
  );

  const startTime = formatOrganizerTime(
    trip.startDateTime,
    trip.timezone,
  );

  const endTime = formatOrganizerTime(
    trip.endDateTime,
    trip.timezone,
  );

  const journeyCities = [
    journey?.pickupCity,
    journey?.destination,
    journey?.dropCity,
  ].filter(
    (city): city is string =>
      Boolean(city?.trim()),
  );

  const included = (
    trip.included ?? []
  ).filter(Boolean);

  const currentPrice =
    pricing?.discountedPrice ??
    pricing?.originalPrice ??
    null;

  const hasDiscount =
    pricing?.originalPrice != null &&
    currentPrice != null &&
    pricing.originalPrice > currentPrice;

  const availableSpots =
    availability?.availableSpots;

  const isSoldOut =
    availability?.isSoldOut === true;

  const isBookingOpen =
    availability?.isBookingOpen === true;

  const badge =
    isSoldOut
      ? "Sold out"
      : availability?.badge ||
        (
          availableSpots != null &&
          availableSpots > 0 &&
          availableSpots <= 10
            ? `🔥 ${availableSpots} spots left`
            : null
        );

  const eventUrl =
    `/events/${encodeURIComponent(trip.eventId)}` +
    `?eventDateId=${encodeURIComponent(trip.eventDateId)}`;

  const buttonLabel =
    isSoldOut
      ? availability?.waitlistEnabled
        ? "Waitlist"
        : "View"
      : isBookingOpen
        ? "Book"
        : "View";

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#EAE6E2] bg-white shadow-[0_5px_18px_rgba(0,0,0,0.06)] transition-all duration-300 hover:border-[#F5CBD6] hover:shadow-[0_8px_24px_rgba(0,0,0,0.09)]">

      {/* ================= EVENT IMAGE ================= */}

      <Link
        href={eventUrl}
        className="relative block h-[190px] w-full shrink-0 overflow-hidden bg-[#F4F1ED] sm:h-[220px] lg:h-[205px] xl:h-[225px]"
      >

        <OrganizerImage
          src={trip.imageUrl}
          alt={trip.title}
          className="transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />

        {/* ================= AVAILABILITY BADGE ================= */}

        {badge && (
          <div
            className={`absolute top-3 left-3 rounded-full px-3 py-1.5 text-[12px] font-bold text-white sm:text-[13px] ${
              isSoldOut
                ? "bg-[#C5345D]"
                : "bg-[#E9A73E]"
            }`}
          >

            {badge}

          </div>
        )}

        {/* ================= DATE AND TITLE ================= */}

        <div className="absolute right-0 bottom-0 left-0 p-4">

          {(dateLabel ||
            trip.duration?.label) && (
            <div className="mb-2 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/35 bg-white/20 px-3 py-1.5 text-[12px] font-bold text-white backdrop-blur-sm">

              {dateLabel && (
                <span>{dateLabel}</span>
              )}

              {dateLabel &&
                trip.duration?.label && (
                  <span className="text-white/50">
                    |
                  </span>
                )}

              {trip.duration?.label && (
                <span className="flex items-center gap-1">

                  <CalendarDays size={14} />

                  {trip.duration.label}

                </span>
              )}

            </div>
          )}

          <h3 className="line-clamp-2 text-[21px] leading-[27px] font-extrabold text-white sm:text-[24px] sm:leading-[30px]">

            {trip.title}

          </h3>

        </div>

      </Link>

      {/* ================= CARD CONTENT ================= */}

      <div className="flex flex-1 flex-col p-4">

        {/* ================= MULTI DAY JOURNEY ================= */}

        {isMultiDay &&
          journeyCities.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2">

              {journeyCities.map(
                (city, index) => (
                  <div
                    key={`${city}-${index}`}
                    className="flex items-center gap-2"
                  >

                    {index > 0 && (
                      <div className="flex items-center">

                        <span className="w-[22px] border-t-2 border-dashed border-[#EE527E]" />

                        <span className="h-[8px] w-[8px] rounded-full bg-[#EE527E]" />

                      </div>
                    )}

                    <span className="text-[14px] font-bold text-[#202020] sm:text-[15px]">

                      {city}

                    </span>

                  </div>
                ),
              )}

            </div>
          )}

        {/* ================= SINGLE DAY EVENT ================= */}

        {!isMultiDay && trip.tagline && (
          <p className="line-clamp-2 text-[14px] leading-[21px] font-bold text-[#202020]">

            {trip.tagline}

          </p>
        )}

        {/* ================= TRANSPORT AND TIME ================= */}

        {isMultiDay &&
          (journey?.travelBy || startTime) && (
            <div className="mt-2 flex items-start gap-2 text-[13px] leading-[20px] text-[#908B85]">

              <span>⏰</span>

              <span>
                {[
                  formatOrganizerLabel(
                    journey?.travelBy,
                  ),
                  startTime,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>

            </div>
          )}

        {!isMultiDay &&
          (startTime || endTime) && (
            <div className="mt-2 flex items-center gap-2 text-[13px] leading-[20px] text-[#908B85]">

              <Clock3
                size={16}
                className="shrink-0 text-[#EE527E]"
              />

              <span>
                {[startTime, endTime]
                  .filter(Boolean)
                  .join(" – ")}
              </span>

            </div>
          )}

        {/* ================= INCLUDED SERVICES ================= */}

        {included.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">

            {included.slice(0, 3).map(
              (item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="rounded-full bg-[#E5F6EE] px-2.5 py-1 text-[11px] font-bold text-[#22A765] sm:text-[12px]"
                >

                  ✓ {item}

                </span>
              ),
            )}

            {included.length > 3 && (
              <span className="rounded-full bg-[#F3F0EA] px-2.5 py-1 text-[11px] font-bold text-[#908B85]">

                +{included.length - 3}

              </span>
            )}

          </div>
        )}

        <div className="flex-1" />

        {/* ================= PRICING FOOTER ================= */}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#EAE6E2] pt-4">

          {currentPrice != null && (
            <div className="min-w-0">

              {pricing?.priceLabel && (
                <p className="mb-1 text-[10px] font-medium text-[#908B85]">

                  {pricing.priceLabel}

                </p>
              )}

              <div className="flex flex-wrap items-center gap-1.5">

                <span className="text-[20px] leading-[26px] font-extrabold text-[#202020]">

                  {formatOrganizerPrice(
                    currentPrice,
                    pricing?.currency,
                  )}

                </span>

                {hasDiscount &&
                  pricing?.originalPrice != null && (
                    <span className="text-[12px] font-semibold text-[#908B85] line-through">

                      {formatOrganizerPrice(
                        pricing.originalPrice,
                        pricing.currency,
                      )}

                    </span>
                  )}

                {hasDiscount &&
                  pricing?.discountPercentage != null &&
                  pricing.discountPercentage > 0 && (
                    <span className="rounded-full bg-[#E5F6EE] px-2 py-1 text-[10px] font-bold text-[#22A765]">

                      {pricing.discountPercentage}% OFF

                    </span>
                  )}

              </div>

            </div>
          )}

          {/* ================= BOOK BUTTON ================= */}

          <Link
            href={eventUrl}
            className="ml-auto inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-linear-to-r from-[#EE527E] to-[#C5345D] px-5 py-3 text-[14px] font-bold text-white transition-opacity hover:opacity-90"
          >

            {buttonLabel}

            <ArrowRight
              size={17}
              strokeWidth={2.5}
            />

          </Link>

        </div>

      </div>

    </article>
  );
}
