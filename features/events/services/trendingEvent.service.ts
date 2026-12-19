
import { createSessionApi } from "@/lib/sessionApi";

import { getToken } from "@/features/login/services/login.service";

import type {
  TrendingEvent,
  TrendingEventApiItem,
  TrendingEventsApiResponse,
} from "../types/event.types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

const api = createSessionApi({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

/* -------------------------------------------------------------------------- */
/*                              FORMAT EVENT DATE                             */
/* -------------------------------------------------------------------------- */

const formatEventDate = (
  dateTime: string | null,
  timezone: string = "Asia/Kolkata"
): string => {
  if (!dateTime) return "Date TBA";

  const date = new Date(dateTime);

  if (Number.isNaN(date.getTime())) {
    return "Date TBA";
  }

  const formatter = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    timeZone: timezone,
  });

  const parts = formatter.formatToParts(date);

  const weekday =
    parts.find((part) => part.type === "weekday")?.value ?? "";

  const day =
    parts.find((part) => part.type === "day")?.value ?? "";

  return `${weekday} ${day}`.trim().toUpperCase();
};

/* -------------------------------------------------------------------------- */
/*                              FORMAT EVENT TIME                             */
/* -------------------------------------------------------------------------- */

const formatSingleTime = (
  dateTime: string,
  timezone: string
): string => {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: timezone,
  })
    .format(new Date(dateTime))
    .replace(/:00(?=\s)/, "");
};

const formatEventTime = (
  startDateTime: string | null,
  endDateTime: string | null,
  timezone: string = "Asia/Kolkata"
): string => {
  if (!startDateTime || !endDateTime) {
    return "Time TBA";
  }

  const startDate = new Date(startDateTime);
  const endDate = new Date(endDateTime);

  if (
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime())
  ) {
    return "Time TBA";
  }

  const start = formatSingleTime(
    startDateTime,
    timezone
  );

  const end = formatSingleTime(
    endDateTime,
    timezone
  );

  const startPeriod = start.slice(-2);
  const endPeriod = end.slice(-2);

  // 6 PM – 10 PM becomes 6–10 PM
  if (startPeriod === endPeriod) {
    return `${start.slice(0, -2).trim()}–${end}`;
  }

  return `${start}–${end}`;
};

/* -------------------------------------------------------------------------- */
/*                           CALCULATE EVENT DURATION                         */
/* -------------------------------------------------------------------------- */

const formatEventDuration = (
  event: TrendingEventApiItem
): string => {
  if (
    event.eventDurationType === "MULTI_DAY" &&
    event.totalDays &&
    event.totalDays > 0
  ) {
    return `${event.totalDays} ${
      event.totalDays === 1 ? "day" : "days"
    }`;
  }

  if (!event.startDateTime || !event.endDateTime) {
    return "";
  }

  const start = new Date(event.startDateTime).getTime();

  const end = new Date(event.endDateTime).getTime();

  const difference = end - start;

  if (!Number.isFinite(difference) || difference <= 0) {
    return "";
  }

  const totalMinutes = Math.round(
    difference / (1000 * 60)
  );

  const hours = Math.floor(totalMinutes / 60);

  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} mins`;
  }

  if (minutes === 0) {
    return `${hours} ${hours === 1 ? "hr" : "hrs"}`;
  }

  return `${hours}h ${minutes}m`;
};

/* -------------------------------------------------------------------------- */
/*                           FORMAT EVENT LOCATION                            */
/* -------------------------------------------------------------------------- */

const formatEventLocation = (
  event: TrendingEventApiItem
): string => {
  if (event.eventDurationType === "MULTI_DAY") {
    return (
      [
        event.destinationPlace,
        event.destinationArea,
      ]
        .filter(Boolean)
        .join(", ") ||
      event.pickupCity ||
      "Location TBA"
    );
  }

  return (
    [event.venueName, event.fullAddress]
      .filter(Boolean)
      .join(", ") ||
    "Location TBA"
  );
};

/* -------------------------------------------------------------------------- */
/*                              WOMEN PRICING                                 */
/* -------------------------------------------------------------------------- */

const getWomenPricing = (
  event: TrendingEventApiItem
) => {
  const originalPrice = event.womenEntryPrice ?? null;

  const price =
    event.womenDiscountedPrice ??
    event.womenEntryPrice ??
    null;

  const discountPercentage =
    price !== null &&
    originalPrice !== null &&
    price < originalPrice
      ? event.womenDiscountPercentage ?? 0
      : 0;

  return {
    price,
    originalPrice,
    discountPercentage,
  };
};

/* -------------------------------------------------------------------------- */
/*                        MAP API EVENT TO CARD DATA                          */
/* -------------------------------------------------------------------------- */

const mapTrendingEvent = (
  event: TrendingEventApiItem
): TrendingEvent => {
  const timezone = event.timezone || "Asia/Kolkata";

  const pricing = getWomenPricing(event);

  return {
    // Actual database event ID
    id: event.eventId,

    eventDateId: event.eventDateId,

    title: event.title,

    // Actual event cover photo
    image: event.coverPhoto ?? "",

    date: formatEventDate(
      event.startDateTime,
      timezone
    ),

    time: formatEventTime(
      event.startDateTime,
      event.endDateTime,
      timezone
    ),

    duration: formatEventDuration(event),

    location: formatEventLocation(event),

    category:
      event.category?.label?.toUpperCase() ?? "EVENT",

    categoryId: event.category?.id ?? null,

    // Women pricing only
    price: pricing.price,

    originalPrice: pricing.originalPrice,

    discountPercentage: pricing.discountPercentage,

    // Do not use totalCapacity as remaining availability
    spotsLeft: event.spotsLeft ?? null,

    availabilityLabel: "spots left",

    isFavourite: event.isFavourite ?? false,
  };
};

/* -------------------------------------------------------------------------- */
/*                              GET ALL EVENTS                                */
/* -------------------------------------------------------------------------- */

export const getTrendingEvents = async (
  page: number = 1,
  limit: number = 20,
  signal?: AbortSignal,
  city?: string,
  search?: string,
): Promise<TrendingEvent[]> => {
  const token = getToken();

  const response =
   await api.get<TrendingEventsApiResponse>(
  "/users-event/events/get-all",
  {
    params: {
      city,
      search: search || undefined,
      page,
      limit,
      type: "trending",
      eventDurationType: "SINGLE_DAY",
    },

    headers: token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {},

    signal,
  }
);

  if (!response.data.success) {
    throw new Error(
      response.data.message ||
        "Failed to fetch events."
    );
  }

  const items = response.data.data?.items;

  if (!Array.isArray(items)) {
    throw new Error("Invalid events API response.");
  }

  return items.map(mapTrendingEvent);
};
