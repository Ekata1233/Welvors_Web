import type { NearbyEvent } from "../types/event.types";
import type { NearbyEventApiItem } from "../types/nearby-event.types";

// ==========================================
// FORMAT DATE
// ==========================================

const formatDate = (
  value: string,
  timezone = "Asia/Kolkata",
) => {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: timezone,
  }).format(new Date(value));
};

// ==========================================
// FORMAT TIME
// ==========================================

const formatTime = (
  value: string,
  timezone = "Asia/Kolkata",
) => {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: timezone,
  })
    .format(new Date(value))
    .toUpperCase();
};

// ==========================================
// GET AVAILABLE TICKET PRICING
// ==========================================

const getEventPricing = (
  event: NearbyEventApiItem,
) => {
  const ticketPrices = [
    {
      capacity: event.menCapacity,
      price: event.menEntryPrice,
      discountedPrice: event.menDiscountedPrice,
      discount: event.menDiscountPercentage,
    },
    {
      capacity: event.womenCapacity,
      price: event.womenEntryPrice,
      discountedPrice: event.womenDiscountedPrice,
      discount: event.womenDiscountPercentage,
    },
    {
      capacity: event.otherCapacity,
      price: event.otherEntryPrice,
      discountedPrice: event.otherDiscountedPrice,
      discount: event.otherDiscountPercentage,
    },
    {
      capacity: event.coupleCapacity,
      price: event.coupleEntryPrice,
      discountedPrice: event.coupleDiscountedPrice,
      discount: event.coupleDiscountPercentage,
    },
  ]
    .filter(
      (ticket) =>
        (ticket.capacity ?? 0) > 0 &&
        ticket.price !== null &&
        ticket.price >= 0,
    )
    .map((ticket) => {
      const originalPrice = ticket.price ?? 0;

      const discount = ticket.discount ?? 0;

      const finalPrice =
        discount > 0 &&
        ticket.discountedPrice !== null
          ? ticket.discountedPrice
          : originalPrice;

      return {
        price: finalPrice,
        originalPrice,
        discount,
      };
    })
    .sort((a, b) => a.price - b.price);

  return ticketPrices[0] ?? null;
};

// ==========================================
// MAP NEARBY EVENT CARD
// ==========================================

export const mapNearbyEvent = (
  event: NearbyEventApiItem,
) => {
  const timezone =
    event.timezone || "Asia/Kolkata";

  const pricing = getEventPricing(event);

  const isMultiDay =
    event.eventDurationType === "MULTI_DAY";

  const startDate = formatDate(
    event.startDateTime,
    timezone,
  );

  const endDate = formatDate(
    event.endDateTime,
    timezone,
  );

  const startTime = formatTime(
    event.startDateTime,
    timezone,
  );

  const endTime = formatTime(
    event.endDateTime,
    timezone,
  );

  const venue = isMultiDay
    ? event.destinationPlace ?? ""
    : event.venueName ?? event.fullAddress ?? "";

  const location = isMultiDay
    ? [
        event.pickupCity,
        event.destinationPlace,
      ]
        .filter(Boolean)
        .join(" → ")
    : event.fullAddress ?? event.venueName ?? "";
const transportDetails = [
  event.journeyThere,
  event.journeyBack,
]
  .filter(Boolean)
  .join(" · ");

const guestDetails = [
  event.groupSize
    ? `${event.groupSize} guests`
    : null,

  event.minAge !== null && event.maxAge !== null
    ? `Age ${event.minAge}–${event.maxAge}`
    : null,
]
  .filter(Boolean)
  .join(" · ");

  return {
    // ================= BASIC DETAILS =================

    id: event.eventId,

    eventId: event.eventId,

    eventDateId: event.eventDateId,

    title: event.title,

    image: event.coverPhoto ?? "",

    category: event.category?.label ?? "",

    categoryIcon: event.category?.icon ?? "",

    eventDurationType: event.eventDurationType,

    tripType: event.tripType,

    // ================= BADGE =================

   

    // ================= DATE AND TIME =================

    date: isMultiDay
      ? `${startDate} – ${endDate}`
      : startDate,

    day: event.startDay,

    time: isMultiDay
      ? startTime
      : `${startTime} – ${endTime}`,

    duration: isMultiDay
      ? event.totalDays
        ? `${event.totalDays} ${
            event.totalDays === 1 ? "day" : "days"
          }`
        : ""
      : `${startTime} – ${endTime}`,

    // ================= LOCATION =================

    venue,

    location,
distance: event.distanceFromCity
  ? parseFloat(event.distanceFromCity) || 0
  : 0,

    // ================= PRICING =================

    price: pricing?.price ?? null,

    originalPrice: pricing?.originalPrice ?? null,

    discount: pricing?.discount ?? 0,

    // ================= RATING AND LIKES =================

    rating: event.averageRating ?? 0,

    totalReviews: event.totalReviews ?? 0,

    totalLikes: event.totalLikes ?? 0,

    isLiked: event.isLiked ?? false,

    isFavourite: event.isLiked ?? false,

    isTrending: event.isTrending ?? false,

    // ================= CAPACITY =================

    totalCapacity: event.totalCapacity ?? 0,

    totalDays: event.totalDays,

    // ================= TRIP DETAILS =================

    amenities: event.amenities ?? [],

    pickupCity: event.pickupCity,

    destinationPlace: event.destinationPlace,

    journeyThere: event.journeyThere,

    journeyBack: event.journeyBack,

    // ================= AGE RANGE =================

    minAge: event.minAge,

    maxAge: event.maxAge,

  

badge: event.category?.label ?? "",

badgeType: "verified" as const,

transportDetails,

guestDetails,

discountPercentage: pricing?.discount ?? 0,
  };
};

export type NearbyEventCardData =
  ReturnType<typeof mapNearbyEvent>;