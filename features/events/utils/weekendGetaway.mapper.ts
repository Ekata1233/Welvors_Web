import type {
  NearbyEventApiItem,
} from "../types/nearby-event.types";

// ==========================================
// FORMAT DATE
// ==========================================

const formatDate = (
  value: string,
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
// GET TICKET PRICING
// ==========================================

const getGetawayPricing = (
  event: NearbyEventApiItem,
) => {
  const tickets = [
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

      const discountPercentage =
        ticket.discount ?? 0;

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
// MAP WEEKEND GETAWAY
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

  const totalDays = event.totalDays;

  const amenities = [
    ...new Set(event.amenities ?? []),
  ];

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

    const route = [
  event.pickupCity,
  event.destinationPlace,
]
  .filter(Boolean)
  .join(" → ");

const pickupDetails = [
  event.pickupPoint,
  event.exactPickupSpot,
]
  .filter(Boolean)
  .join(" · ");

const includes = [
  ...new Set(event.amenities ?? []),
];

const spotsLeft = null;

  return {
    // ======================================
    // BASIC DETAILS
    // ======================================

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

    // ======================================
    // DATE AND DURATION
    // ======================================

    date: [startDate, endDate]
      .filter(Boolean)
      .join(" – "),

    startDate,

    endDate,

    startDateTime: event.startDateTime,

    endDateTime: event.endDateTime,

    timezone,

    duration: totalDays
      ? `${totalDays} ${totalDays === 1 ? "day" : "days"}`
      : "",

    totalDays,

    dates: event.dates ?? [],

    // ======================================
    // PICKUP AND DESTINATION
    // ======================================

    pickupCity: event.pickupCity ?? "",

    pickupPoint: event.pickupPoint ?? "",

    exactPickupSpot:
      event.exactPickupSpot ?? "",

    destination: event.destinationPlace ?? "",

    destinationPlace:
      event.destinationPlace ?? "",

    destinationArea:
      event.destinationArea ?? "",

    location: [
      event.pickupCity,
      event.destinationPlace,
    ]
      .filter(Boolean)
      .join(" → "),

    // ======================================
    // JOURNEY
    // ======================================

    journeyThere: event.journeyThere ?? "",

    journeyBack: event.journeyBack ?? "",

    transportDetails: [
      event.journeyThere,
      event.journeyBack,
    ]
      .filter(Boolean)
      .join(" · "),

    // ======================================
    // AMENITIES
    // ======================================

    amenities,

    tripDays: event.tripDays ?? [],

    // ======================================
    // PRICING
    // ======================================

    price: pricing?.price ?? null,

    originalPrice:
      pricing?.originalPrice ?? null,

    discountPercentage:
      pricing?.discountPercentage ?? 0,

    priceType: event.priceType,

    // ======================================
    // GUEST DETAILS
    // ======================================

    totalCapacity: event.totalCapacity,

    groupSize: event.groupSize,

    minAge: event.minAge,

    maxAge: event.maxAge,

    guestDetails,

    // ======================================
    // RATINGS AND LIKES
    // ======================================

    rating: event.averageRating ?? 0,

    totalReviews: event.totalReviews ?? 0,

    totalLikes: event.totalLikes ?? 0,

    isLiked: event.isLiked ?? false,

    isFavourite: event.isLiked ?? false,

    isTrending: event.isTrending ?? false,
      route,

  pickupDetails,

  spotsLeft,

  includes,

  };
};

export type WeekendGetawayCardData =
  ReturnType<typeof mapWeekendGetaway>;