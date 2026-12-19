"use client";

import { useEventPricing } from "@/features/events/utils/EventPricingProvider";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventPricingData,
} from "../utils/event-details.mapper";

import {
  formatEventCurrency,
} from "../utils/event-details.utils";
import { getToken } from "@/features/login/services/login.service";

// ======================================================
// EVENT BOOKING BAR
// ======================================================

export default function EventBookingBar({
  event,
}: EventSectionProps) {

  const router = useRouter();

  // ====================================================
  // STEP 1 - GET DYNAMIC EVENT PRICING
  // ====================================================

  const pricing = mapEventPricingData(event);

  const isCouplePricing =
    pricing.priceType === "PER_COUPLE";

  // ====================================================
  // STEP 2 - GET AVAILABLE TICKET PRICES
  // ====================================================

  const ticketOptions = isCouplePricing
    ? [pricing.couple]
    : [
        pricing.men,
        pricing.women,
        pricing.other,
      ];

  const availablePrices = ticketOptions
    .filter(
      (ticket) =>
        ticket.capacity !== null &&
        ticket.capacity > 0,
    )
    .map((ticket) => ticket.price)
    .filter(
      (price): price is number =>
        typeof price === "number" &&
        Number.isFinite(price) &&
        price >= 0,
    );

  // ====================================================
  // STEP 3 - DISPLAY TICKET PRICE
  // ====================================================

  const display = useEventPricing(event);
  const formattedPrice =
    display.price !== null
      ? formatEventCurrency(
          display.price,
          pricing.currency,
        )
      : "Price unavailable";

const isTicketBooked = event.isTicketBooked === true;

const isBookingAvailable =
  isTicketBooked ||
  (availablePrices.length > 0 &&
    event.status === "PUBLISHED");

  // ====================================================
  // STEP 4 - JOIN EVENT HANDLER
  // ====================================================

 // ======================================================
// JOIN EVENT WITH AUTHENTICATION CHECK
// ======================================================

// ======================================================
// JOIN EVENT WITH AUTHENTICATION CHECK
// ======================================================
const handleJoinEvent = () => {
  if (!isBookingAvailable) {
    return;
  }

  const token = getToken();

  // Already booked - redirect to booking summary
  if (token && isTicketBooked) {
    if (!event.bookingId) {
      console.error("Booking ID is missing");
      return;
    }

    router.push(
      `/events/booking-summary/${encodeURIComponent(event.bookingId)}`
    );

    return;
  }

  // Not booked - redirect to checkout
  const checkoutUrl =
    `/events/${encodeURIComponent(event.id)}/checkout`;

  if (token) {
    router.push(checkoutUrl);
    return;
  }

  // Not logged in - redirect to login
  router.push(
    `/login?redirect=${encodeURIComponent(checkoutUrl)}`
  );
};
  // ====================================================
  // STEP 5 - RENDER BOOKING BAR
  // ====================================================

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 w-full border-t border-[#EAE6E2] bg-white/95 shadow-[0_-8px_35px_rgba(0,0,0,0.07)] backdrop-blur-md">

      <div className="mx-auto flex w-full max-w-[1280px] items-center gap-3 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] sm:gap-5 md:px-8 md:pt-4">

        {/* ================= EVENT PRICE ================= */}

        <div className="min-w-[95px] shrink-0 sm:min-w-[115px]">

          {display.price !== null && (display.isFallback || new Set(availablePrices).size > 1) && (
              <p className="text-[10px] leading-[14px] font-semibold text-[#908B85] sm:text-[11px]">

                {display.isFallback ? "Reference price" : "Ticket price"}

              </p>
            )}

          <h3 className="text-[22px] leading-[28px] font-extrabold text-[#202020] sm:text-[25px]">

            {formattedPrice}

          </h3>

          <p className="mt-[2px] text-[11px] leading-[15px] font-semibold text-[#908B85] sm:text-[12px]">

            {isCouplePricing
              ? "Per couple"
              : "Per person"}

          </p>

        </div>

        {/* ================= JOIN EVENT BUTTON ================= */}

        <button
          type="button"
          onClick={handleJoinEvent}
          disabled={!isBookingAvailable}
          className="group flex min-h-[52px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[17px] bg-linear-to-r from-[#EE4D78] to-[#C8325B] px-4 py-3 text-[14px] leading-[20px] font-bold text-white shadow-[0_8px_24px_rgba(238,77,120,0.25)] transition-all duration-300 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-[58px] sm:text-[16px]"
        >
<span>
  {isBookingAvailable
    ? "Join This Event"
    : "Booking Unavailable"}
</span>

          {isBookingAvailable && (
            <ArrowRight
              size={19}
              strokeWidth={2.2}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />
          )}

        </button>

      </div>

    </div>
  );
}
