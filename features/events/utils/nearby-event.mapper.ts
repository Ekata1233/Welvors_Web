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
// MAP NEARBY EVENT CARD
// ==========================================

export const mapNearbyEvent = (
  event: NearbyEventApiItem,
) => {
  const timezone =
    event.timezone || "Asia/Kolkata";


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

    ticketPricing: event,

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

  };
};

export type NearbyEventCardData =
  ReturnType<typeof mapNearbyEvent>;