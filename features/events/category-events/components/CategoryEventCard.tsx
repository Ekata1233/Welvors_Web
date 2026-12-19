"use client";

import { useEventPricing } from "@/features/events/utils/EventPricingProvider";
import Link from "next/link";

import {
  Heart,
  CalendarDays,
  MapPin,
  BusFront,
  UsersRound,
  Clock3,
  ArrowRight,
  ImageIcon,
} from "lucide-react";

import type {
  CategoryEventItem,
} from "../types/categoryEvents.types";

import {
  formatCategoryPrice,
  formatCategoryTime,
  getCategoryEventDateLabel,
  getCategoryEventDuration,
  getCategoryEventRoute,
  getCategoryEventUrl,
} from "../utils/categoryEvents.utils";

interface CategoryEventCardProps {
  event: CategoryEventItem;
  onToggleLike?: (event: CategoryEventItem) => void;
}

export default function CategoryEventCard({
  event,
  onToggleLike,
}: CategoryEventCardProps) {
  const price = useEventPricing(event);

  const route = getCategoryEventRoute(event);

  const dateLabel = getCategoryEventDateLabel(event);

  const duration = getCategoryEventDuration(event);

  const eventUrl = getCategoryEventUrl(event);

  const isMultiDay =
    event.eventDurationType === "MULTI_DAY";

  const startTime = formatCategoryTime(
    event.startDateTime,
    event.timezone
  );

  const endTime = formatCategoryTime(
    event.endDateTime,
    event.timezone
  );

  const hasAgeRange =
    event.minAge !== null &&
    event.maxAge !== null;

  const isSoldOut = event.remainingSeats === 0;

  const hasLowAvailability =
    typeof event.remainingSeats === "number" &&
    event.remainingSeats > 0 &&
    event.remainingSeats <= 10;

  const canJoinWaitlist =
    isSoldOut && event.waitlistEnabled === true;

  const hasExistingBooking =
    event.isTicketBooked === true &&
    Boolean(event.bookingId);

  const bookingUrl = hasExistingBooking
    ? `/events/booking-summary/${encodeURIComponent(
        event.bookingId!
      )}`
    : eventUrl;

  const transportDetails = [
    event.journeyThere,
    event.pickupPoint
      ? `Pickup & drop ${event.pickupPoint}`
      : event.exactPickupSpot,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#EFEAE6] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.07)] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(0,0,0,0.12)]">

      {/* ====================================== */}
      {/* EVENT COVER IMAGE                      */}
      {/* ====================================== */}

      <div className="relative h-[210px] w-full shrink-0 overflow-hidden bg-[#F1EEEA] sm:h-[220px] xl:h-[230px]">

        <Link
          href={eventUrl}
          aria-label={`View ${event.title}`}
          className="absolute inset-0 block"
        >

          {event.coverPhoto ? (
            <img
              src={event.coverPhoto}
              alt={event.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <ImageIcon
                size={36}
                className="text-[#B8B0A8]"
              />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        </Link>

        {/* Availability Badge */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-2">

          {isSoldOut ? (
            <span className="rounded-full bg-[#C64A16] px-3 py-1 text-[12px] font-bold text-white">
              Sold out
              {typeof event.waitlistCount === "number" &&
                event.waitlistCount > 0 &&
                ` · ${event.waitlistCount} waiting`}
            </span>
          ) : hasLowAvailability ? (
            <span className="rounded-full bg-[#EBA43B] px-3 py-1 text-[12px] font-bold text-white">
              {event.remainingSeats} spots left
            </span>
          ) : event.isTrending ? (
            <span className="rounded-full bg-[#D43D69] px-3 py-1 text-[12px] font-bold text-white">
              🔥 Trending
            </span>
          ) : null}

        </div>

        {/* Favourite Button */}
        <button
          type="button"
          aria-label={
            event.isLiked
              ? "Remove from favourites"
              : "Add to favourites"
          }
          aria-pressed={event.isLiked}
          disabled={!onToggleLike}
          onClick={() => onToggleLike?.(event)}
          title={
            onToggleLike
              ? "Favourite event"
              : "Favourite action not connected"
          }
          className="absolute top-3 right-3 flex h-[43px] w-[43px] items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105 disabled:cursor-default"
        >
          <Heart
            size={23}
            strokeWidth={2.2}
            className={
              event.isLiked
                ? "fill-[#EE4D78] text-[#EE4D78]"
                : "text-[#202020]"
            }
          />
        </button>

        {/* Date and Duration */}
        <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex flex-wrap items-center gap-1.5">

          {dateLabel && (
            <span className="flex items-center gap-1 rounded-full bg-white px-3 py-[6px] text-[11px] font-bold text-[#202020] shadow-sm sm:text-[12px]">
              <CalendarDays size={13} />
              {dateLabel}
            </span>
          )}

          {isMultiDay && duration ? (
            <span className="flex items-center gap-1 rounded-full bg-white px-3 py-[6px] text-[11px] font-bold text-[#202020] shadow-sm sm:text-[12px]">
              <CalendarDays size={13} />
              {duration}
            </span>
          ) : startTime && endTime ? (
            <span className="flex items-center gap-1 rounded-full bg-white px-3 py-[6px] text-[11px] font-bold text-[#202020] shadow-sm sm:text-[12px]">
              <Clock3 size={13} />
              {startTime} – {endTime}
            </span>
          ) : null}

        </div>

      </div>

      {/* ====================================== */}
      {/* EVENT CONTENT                          */}
      {/* ====================================== */}

      <div className="flex flex-1 flex-col px-4 pt-3.5 pb-4">

        {/* Event Title */}
        <Link href={eventUrl}>
          <h3 className="line-clamp-2 text-[18px] leading-[24px] font-bold text-[#202020] transition-colors hover:text-[#D43D69] lg:text-[19px]">
            {event.title}
          </h3>
        </Link>

        {/* Location / Trip Route */}
        <div className="mt-2 space-y-2">

          {route.length > 0 ? (
            <div className="flex flex-wrap items-center gap-y-1 text-[13px] font-bold text-[#202020]">

              {route.map((place, index) => (
                <div
                  key={`${place}-${index}`}
                  className="flex items-center"
                >
                  {index > 0 && (
                    <span className="mx-1 flex items-center gap-[3px]">

                      <span className="h-[8px] w-[8px] shrink-0 rounded-full bg-[#EE4D78]" />

                      <span className="w-[18px] border-t-2 border-dashed border-[#EE4D78] xl:w-[30px]" />

                      <span className="h-[8px] w-[8px] shrink-0 rounded-full border-2 border-[#EE4D78]" />

                    </span>
                  )}

                  <span className="capitalize">
                    {place}
                  </span>

                </div>
              ))}

            </div>
          ) : (
            (event.venueName ||
              event.fullAddress ||
              event.pickupCity) && (
              <div className="flex items-start gap-1.5">

                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 fill-[#FCE5ED] text-[#EE4D78]"
                />

                <p className="line-clamp-1 text-[14px] text-[#68645F]">
                  {event.venueName ||
                    event.fullAddress ||
                    event.pickupCity}
                </p>

              </div>
            )
          )}

          {/* Travel Information */}
          {isMultiDay && transportDetails ? (
            <div className="flex items-start gap-1.5">

              <BusFront
                size={15}
                className="mt-0.5 shrink-0 text-[#4788B6]"
              />

              <p className="line-clamp-1 text-[13px] text-[#908B85]">
                {transportDetails}
              </p>

            </div>
          ) : event.distanceFromCity || event.landmark ? (
            <div className="flex items-start gap-1.5">

              <BusFront
                size={15}
                className="mt-0.5 shrink-0 text-[#4788B6]"
              />

              <p className="line-clamp-1 text-[13px] text-[#908B85]">
                {event.distanceFromCity || event.landmark}
              </p>

            </div>
          ) : null}

          {/* Guest Information */}
          {(hasAgeRange || event.groupSize) && (
            <div className="flex items-center gap-1.5">

              <UsersRound
                size={16}
                className="shrink-0 text-[#69438B]"
              />

              <p className="text-[13px] text-[#68645F]">

                {[
                  hasAgeRange
                    ? `Ages ${event.minAge}–${event.maxAge}`
                    : null,

                  event.groupSize
                    ? `Group size ${event.groupSize}`
                    : null,
                ]
                  .filter(Boolean)
                  .join(" · ")}

              </p>

            </div>
          )}

        </div>

        {/* Additional Dates */}
        {event.dates?.length > 1 && (
          <Link
            href={eventUrl}
            className="mt-2 w-fit text-[12px] font-semibold text-[#D43D69] hover:underline"
          >
            +{event.dates.length - 1} more{" "}
            {event.dates.length === 2 ? "date" : "dates"}
          </Link>
        )}

        <div className="flex-1" />

        {/* ====================================== */}
        {/* PRICING AND BOOK BUTTON                */}
        {/* ====================================== */}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#EAE6E2] pt-3">

          {/* Pricing */}
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">

            <span className="text-[19px] leading-none font-extrabold text-[#202020]">
              {price.price === null
                ? "View price"
                : formatCategoryPrice(price.price)}
            </span>

            {price.originalPrice !== null &&
              price.discountPercentage > 0 && (
                <>
                  <span className="text-[12px] font-semibold text-[#908B85] line-through">
                    {formatCategoryPrice(
                      price.originalPrice
                    )}
                  </span>

                  <span className="rounded-full bg-[#E5F6ED] px-2 py-1 text-[10px] font-bold text-[#13A35B]">
                    {price.discountPercentage}% OFF
                  </span>
                </>
              )}

            {price.price !== null && (
              <span className="text-[12px] font-medium text-[#908B85]">
                {price.isFallback ? "Reference price" : event.priceType === "PER_PERSON"
                  ? "/ person"
                  : event.priceType === "PER_COUPLE"
                    ? "/ couple"
                    : "/ ticket"}
              </span>
            )}

          </div>

          {/* Booking Button */}
          {isSoldOut &&
          !canJoinWaitlist &&
          !hasExistingBooking ? (
            <span className="rounded-full bg-[#F3F0EC] px-4 py-2.5 text-[13px] font-bold text-[#908B85]">
              Sold out
            </span>
          ) : (
            <Link
              href={bookingUrl}
              className={`
                ml-auto inline-flex shrink-0 items-center
                justify-center gap-1.5 rounded-full
                px-4 py-[11px] text-[13px] font-bold
                text-white transition hover:brightness-105
                active:scale-[0.98]
                ${
                  canJoinWaitlist && !hasExistingBooking
                    ? "bg-gradient-to-r from-[#F3A34D] to-[#E57F2A]"
                    : "bg-gradient-to-r from-[#EE4D78] to-[#C9325D]"
                }
              `}
            >
              {hasExistingBooking
                ? "View ticket"
                : canJoinWaitlist
                  ? "Join waitlist"
                  : "Book"}

              <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          )}

        </div>

      </div>

    </article>
  );
}
