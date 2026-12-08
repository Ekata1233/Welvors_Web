
import type {
  NearbyEventApiItem,
} from "../types/nearby-event.types";

// ==========================================
// FORMAT DATE
// ==========================================

const formatDate = (
  value: string | null,
  timezone = "Asia/Kolkata",
) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: timezone,
  }).format(date);
};

// ==========================================
// FORMAT TIME
// ==========================================

const formatTime = (
  value: string | null,
  timezone = "Asia/Kolkata",
) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: timezone,
  }).format(date).toUpperCase();
};

// ==========================================
// FORMAT LOCATION NAME
// ==========================================

const formatLocation = (
  value: string | null,
) => {
  if (!value) return "";

  return value
    .trim()
    .replace(/\b\w/g, (char) =>
      char.toUpperCase(),
    );
};

// ==========================================
// GET VALID TICKET PRICES
// ==========================================

const getGetawayPricing = (
  event: NearbyEventApiItem,
) => {
  const tickets = [
    {
      capacity: event.menCapacity,
      originalPrice: event.menEntryPrice,
      discountedPrice: event.menDiscountedPrice,
      discountPercentage: event.menDiscountPercentage,
    },
    {
      capacity: event.womenCapacity,
      originalPrice: event.womenEntryPrice,
      discountedPrice: event.womenDiscountedPrice,
      discountPercentage: event.womenDiscountPercentage,
    },
    {
      capacity: event.otherCapacity,
      originalPrice: event.otherEntryPrice,
      discountedPrice: event.otherDiscountedPrice,
      discountPercentage: event.otherDiscountPercentage,
    },
    {
      capacity: event.coupleCapacity,
      originalPrice: event.coupleEntryPrice,
      discountedPrice: event.coupleDiscountedPrice,
      discountPercentage: event.coupleDiscountPercentage,
    },
  ]
    .filter(
      (ticket) =>
        (ticket.capacity ?? 0) > 0 &&
        ticket.originalPrice !== null &&
        ticket.originalPrice >= 0,
    )
    .map((ticket) => {
      const originalPrice =
        ticket.originalPrice ?? 0;

      const discountPercentage =
        ticket.discountPercentage ?? 0;

      const price =
        discountPercentage > 0 &&
        ticket.discountedPrice !== null
          ? ticket.discountedPrice
          : originalPrice;

      return {
        price,
        originalPrice,
        discountPercentage,
      };
    })
    .sort((a, b) => a.price - b.price);

  return tickets[0] ?? null;
};

// ==========================================
// MAP GETAWAY CARD
// ==========================================

export const mapWeekendGetaway = (
  event: NearbyEventApiItem,
) => {
  const timezone =
    event.timezone || "Asia/Kolkata";

  const pricing = getGetawayPricing(event);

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

  const pickupCity = formatLocation(
    event.pickupCity,
  );

  const destination = formatLocation(
    event.destinationPlace,
  );

  const totalDays = event.totalDays;

  const amenities = [
    ...new Set(event.amenities ?? []),
  ];

const route: string[] = [
  pickupCity,
  destination,
  pickupCity,
].filter(Boolean);
  const pickupDetails = [
    startTime ? `Pickup ${startTime}` : "",
    formatLocation(event.pickupPoint),
  ]
    .filter(Boolean)
    .join(" · ");

  const guestDetails = [
    event.groupSize
      ? `${event.groupSize} guests`
      : null,

    event.minAge !== null &&
    event.maxAge !== null
      ? `Age ${event.minAge}–${event.maxAge}`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    // BASIC DETAILS

    id: event.eventId,

    eventId: event.eventId,

    eventDateId: event.eventDateId,

    title: event.title,

    image: event.coverPhoto ?? "",

    category: event.category?.label ?? "",

    categoryIcon: event.category?.icon ?? "",

    badge: event.category?.label ?? "",

    eventDurationType: event.eventDurationType,

    tripType: event.tripType,

    // DATE AND DURATION

    date: [startDate, endDate]
      .filter(Boolean)
      .join(" – "),

    startDate,

    endDate,

    startDateTime: event.startDateTime,

    endDateTime: event.endDateTime,

    timezone,

    duration: totalDays
      ? `${totalDays}D`
      : "",

    totalDays,

    dates: event.dates ?? [],

    // ROUTE DETAILS

    route,

    pickupDetails,

    pickupCity,

    pickupPoint: event.pickupPoint ?? "",

    exactPickupSpot:
      event.exactPickupSpot ?? "",

    destination,

    destinationPlace: destination,

    destinationArea:
      event.destinationArea ?? "",

    location: route,

    // JOURNEY DETAILS

    journeyThere: event.journeyThere ?? "",

    journeyBack: event.journeyBack ?? "",

    transportDetails: [
      event.journeyThere,
      event.journeyBack,
    ]
      .filter(Boolean)
      .join(" · "),

    // AMENITIES

    amenities,

    includes: amenities.slice(0, 3),

    tripDays: event.tripDays ?? [],

    // AVAILABILITY

    spotsLeft: null,

    totalCapacity: event.totalCapacity,

    // PRICING

    price: pricing?.price ?? null,

    originalPrice:
      pricing?.originalPrice ?? null,

    discountPercentage:
      pricing?.discountPercentage ?? 0,

    priceType: event.priceType,

    // GUEST DETAILS

    groupSize: event.groupSize,

    minAge: event.minAge,

    maxAge: event.maxAge,

    guestDetails,

    // RATING AND LIKES

    rating: event.averageRating ?? 0,

    totalReviews: event.totalReviews ?? 0,

    totalLikes: event.totalLikes ?? 0,

    isLiked: event.isLiked ?? false,

    isFavourite: event.isLiked ?? false,

    isTrending: event.isTrending ?? false,
  };
};

export type WeekendGetawayCardData =
  ReturnType<typeof mapWeekendGetaway>;
