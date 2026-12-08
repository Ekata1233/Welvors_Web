
import type {
  CategoryEventItem,
  CategoryEventPrice,
} from "../types/categoryEvents.types";

// ==========================================
// FORMAT PRICE
// ==========================================

export const formatCategoryPrice = (
  amount: number
): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

// ==========================================
// FORMAT DATE
// ==========================================

export const formatCategoryDate = (
  date: string,
  timezone = "Asia/Kolkata"
): string => {
  if (!date || Number.isNaN(new Date(date).getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: timezone,
  }).format(new Date(date));
};

// ==========================================
// FORMAT TIME
// ==========================================

export const formatCategoryTime = (
  date: string,
  timezone = "Asia/Kolkata"
): string => {
  if (!date || Number.isNaN(new Date(date).getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: timezone,
  })
    .format(new Date(date))
    .toUpperCase();
};

// ==========================================
// EVENT DATE LABEL
// ==========================================

export const getCategoryEventDateLabel = (
  event: CategoryEventItem
): string => {
  const timezone = event.timezone || "Asia/Kolkata";

  const start = formatCategoryDate(
    event.startDateTime,
    timezone
  );

  const end = formatCategoryDate(
    event.endDateTime,
    timezone
  );

  if (start && end && start !== end) {
    return `${start} – ${end}`;
  }

  return start;
};

// ==========================================
// EVENT DURATION
// ==========================================

export const getCategoryEventDuration = (
  event: CategoryEventItem
): string => {
  if (
    event.eventDurationType === "MULTI_DAY" &&
    event.totalDays &&
    event.totalDays > 1
  ) {
    return `${event.totalDays}D · ${event.totalDays - 1}N`;
  }

  const start = new Date(event.startDateTime).getTime();
  const end = new Date(event.endDateTime).getTime();

  const duration = (end - start) / (1000 * 60 * 60);

  if (!Number.isFinite(duration) || duration <= 0) {
    return "";
  }

  return `${Number(duration.toFixed(1))} hrs`;
};

// ==========================================
// GET STARTING PRICE AND DISCOUNT
// ==========================================

export const getCategoryEventPrice = (
  event: CategoryEventItem
): CategoryEventPrice => {
  const options = [
    {
      capacity: event.menCapacity,
      original: event.menEntryPrice,
      discounted: event.menDiscountedPrice,
      discount: event.menDiscountPercentage,
    },
    {
      capacity: event.womenCapacity,
      original: event.womenEntryPrice,
      discounted: event.womenDiscountedPrice,
      discount: event.womenDiscountPercentage,
    },
    {
      capacity: event.otherCapacity,
      original: event.otherEntryPrice,
      discounted: event.otherDiscountedPrice,
      discount: event.otherDiscountPercentage,
    },
    {
      capacity: event.coupleCapacity,
      original: event.coupleEntryPrice,
      discounted: event.coupleDiscountedPrice,
      discount: event.coupleDiscountPercentage,
    },
  ];

  const validOptions = options
    .filter(
      (option) =>
        (option.capacity ?? 0) > 0 &&
        option.original !== null &&
        option.original >= 0
    )
    .map((option) => {
      const originalPrice = option.original as number;

      const hasDiscount =
        (option.discount ?? 0) > 0 &&
        option.discounted !== null &&
        option.discounted >= 0 &&
        option.discounted < originalPrice;

      return {
        price: hasDiscount
          ? (option.discounted as number)
          : originalPrice,

        originalPrice,

        discountPercentage: hasDiscount
          ? option.discount ?? 0
          : 0,
      };
    })
    .sort((a, b) => a.price - b.price);

  const lowestPrice = validOptions[0];

  const startingPrice =
    typeof event.startingPrice === "number" &&
    event.startingPrice >= 0
      ? event.startingPrice
      : lowestPrice?.price ?? null;

  const matchingOption = validOptions.find(
    (option) => option.price === startingPrice
  );

  return {
    price: startingPrice,

    originalPrice:
      matchingOption?.discountPercentage
        ? matchingOption.originalPrice
        : null,

    discountPercentage:
      matchingOption?.discountPercentage ?? 0,
  };
};

// ==========================================
// TRIP ROUTE
// ==========================================

export const getCategoryEventRoute = (
  event: CategoryEventItem
): string[] => {
  if (
    event.eventDurationType !== "MULTI_DAY" ||
    !event.pickupCity ||
    !event.destinationPlace
  ) {
    return [];
  }

  return [
    event.pickupCity,
    event.destinationPlace,
    event.pickupCity,
  ];
};

// ==========================================
// EVENT DETAILS URL
// ==========================================

export const getCategoryEventUrl = (
  event: CategoryEventItem
): string => {
  const params = new URLSearchParams({
    eventDateId: event.eventDateId,
  });

  return `/events/${encodeURIComponent(
    event.eventId
  )}?${params.toString()}`;
};
