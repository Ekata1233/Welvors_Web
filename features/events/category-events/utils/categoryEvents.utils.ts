
import type {
  CategoryEventItem,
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
