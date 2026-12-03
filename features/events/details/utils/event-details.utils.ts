
import type {
  ApiDecimal,
  EventAfterExperienceData,
  EventAfterExperienceStep,
  EventDetailsApi,
  EventDetailsApiDate,
} from "../types/event-details.types";

export const DEFAULT_EVENT_TIMEZONE =
  "Asia/Kolkata";

// ======================================================
// CONVERT API DECIMAL TO NUMBER
// ======================================================

export const toNumber = (
  value: ApiDecimal | undefined,
): number | null => {
  if (
    value === null ||
    value === undefined ||
    (typeof value === "string" &&
      value.trim() === "")
  ) {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : null;
};

// ======================================================
// VALIDATE DATE
// ======================================================

export const parseEventDate = (
  value: string | null | undefined,
): Date | null => {
  if (!value) return null;

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? null
    : date;
};

// ======================================================
// VALIDATE TIMEZONE
// ======================================================

export const getValidTimezone = (
  timezone?: string | null,
): string => {
  const value =
    timezone || DEFAULT_EVENT_TIMEZONE;

  try {
    new Intl.DateTimeFormat("en-IN", {
      timeZone: value,
    });

    return value;
  } catch {
    return DEFAULT_EVENT_TIMEZONE;
  }
};

// ======================================================
// GET NEAREST UPCOMING EVENT DATE
// ======================================================

export const getUpcomingEventDate = (
  event: EventDetailsApi,
): EventDetailsApiDate | null => {
  const now = Date.now();

  const dates = [...(event.dates ?? [])]
    .filter((date) => {
      const start = parseEventDate(
        date.startDateTime,
      );

      return (
        date.status === "SCHEDULED" &&
        start !== null &&
        start.getTime() > now
      );
    })
    .sort(
      (a, b) =>
        new Date(a.startDateTime).getTime() -
        new Date(b.startDateTime).getTime(),
    );

  return dates[0] ?? null;
};

// ======================================================
// FORMAT EVENT DATE
// Example: Sat, 19 Dec 2026
// ======================================================

export const formatEventDate = (
  value: string | null | undefined,
  timezone?: string | null,
): string => {
  const date = parseEventDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: getValidTimezone(timezone),
  }).format(date);
};

// ======================================================
// FORMAT SHORT DATE
// Example: 19 Dec
// ======================================================

export const formatShortEventDate = (
  value: string | null | undefined,
  timezone?: string | null,
): string => {
  const date = parseEventDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: getValidTimezone(timezone),
  }).format(date);
};

// ======================================================
// FORMAT DAY
// Example: Saturday
// ======================================================

export const formatEventDay = (
  value: string | null | undefined,
  timezone?: string | null,
): string => {
  const date = parseEventDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    timeZone: getValidTimezone(timezone),
  }).format(date);
};

// ======================================================
// FORMAT EVENT TIME
// Example: 6:00 PM
// ======================================================

export const formatEventTime = (
  value: string | null | undefined,
  timezone?: string | null,
): string => {
  const date = parseEventDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: getValidTimezone(timezone),
  }).format(date);
};

// ======================================================
// FORMAT EVENT TIME RANGE
// Example: 6:00 PM – 10:00 PM
// ======================================================

export const formatEventTimeRange = (
  startDateTime: string | null | undefined,
  endDateTime: string | null | undefined,
  timezone?: string | null,
): string => {
  const start = formatEventTime(
    startDateTime,
    timezone,
  );

  const end = formatEventTime(
    endDateTime,
    timezone,
  );

  if (!start) return "";

  if (!end) return start;

  return `${start} – ${end}`;
};

// ======================================================
// FORMAT EVENT DURATION
// Example: 4 hrs / 2 hrs 30 mins
// ======================================================

export const formatEventDuration = (
  startDateTime: string | null | undefined,
  endDateTime: string | null | undefined,
): string => {
  const start = parseEventDate(startDateTime);
  const end = parseEventDate(endDateTime);

  if (!start || !end) return "";

  const difference =
    end.getTime() - start.getTime();

  if (difference <= 0) return "";

  const totalMinutes = Math.round(
    difference / 60000,
  );

  const hours = Math.floor(totalMinutes / 60);

  const minutes = totalMinutes % 60;

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(
      `${hours} ${hours === 1 ? "hr" : "hrs"}`,
    );
  }

  if (minutes > 0) {
    parts.push(
      `${minutes} ${minutes === 1 ? "min" : "mins"}`,
    );
  }

  return parts.join(" ");
};

// ======================================================
// FORMAT CURRENCY
// Example: ₹680
// ======================================================

export const formatEventCurrency = (
  value: ApiDecimal | undefined,
  currency = "INR",
): string => {
  const amount = toNumber(value);

  if (amount === null) return "";

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return amount.toLocaleString("en-IN");
  }
};

// ======================================================
// FORMAT ENUM LABEL
// SMART_CASUAL -> Smart Casual
// ======================================================

export const formatEnumLabel = (
  value: string | null | undefined,
): string => {
  if (!value) return "";

  return value
    .toLowerCase()
    .split("_")
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1),
    )
    .join(" ");
};

// ======================================================
// FORMAT AGE RANGE
// Example: 21–35 years
// ======================================================

export const formatAgeRange = (
  minAge: number | null | undefined,
  maxAge: number | null | undefined,
): string => {
  if (minAge != null && maxAge != null) {
    return `${minAge}–${maxAge} years`;
  }

  if (minAge != null) {
    return `${minAge}+ years`;
  }

  if (maxAge != null) {
    return `Up to ${maxAge} years`;
  }

  return "";
};

// ======================================================
// CALCULATE DISCOUNTED PRICE
// ======================================================

export const getDiscountedPrice = (
  originalPrice: ApiDecimal,
  discountedPrice: ApiDecimal,
  discountPercentage: ApiDecimal,
): number | null => {
  const original = toNumber(originalPrice);

  const savedDiscountedPrice =
    toNumber(discountedPrice);

  if (original === null || original < 0) {
    return null;
  }

  if (savedDiscountedPrice !== null) {
    return savedDiscountedPrice >= 0 &&
      savedDiscountedPrice <= original
      ? savedDiscountedPrice
      : null;
  }

  const percentage =
    toNumber(discountPercentage) ?? 0;

  if (percentage < 0 || percentage > 100) {
    return null;
  }

  return Math.round(
    original * (1 - percentage / 100) * 100,
  ) / 100;
};

// ======================================================
// GET VALID STRING ARRAY
// ======================================================

export const getStringArray = (
  values: string[] | null | undefined,
): string[] => {
  if (!Array.isArray(values)) return [];

  return values
    .filter(
      (value) =>
        typeof value === "string" &&
        value.trim().length > 0,
    )
    .map((value) => value.trim());
};


// ======================================================
// FORMAT OVERVIEW DATE
// Example: Sat, 19 Dec
// ======================================================

export const formatOverviewDate = (
  value: string | null | undefined,
  timezone?: string | null,
): string => {
  const date = parseEventDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: getValidTimezone(timezone),
  }).format(date);
};

// ======================================================
// FORMAT DAYS REMAINING
// Example: Today, Tomorrow, in 21 days
// ======================================================

export const formatDaysRemaining = (
  value: string | null | undefined,
  timezone?: string | null,
): string => {
  const eventDate = parseEventDate(value);

  if (!eventDate) return "";

  const validTimezone =
    getValidTimezone(timezone);

  const formatter = new Intl.DateTimeFormat(
    "en-CA",
    {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: validTimezone,
    },
  );

  const getCalendarTimestamp = (date: Date) => {
    const parts = formatter.formatToParts(date);

    const year = Number(
      parts.find((part) => part.type === "year")
        ?.value,
    );

    const month = Number(
      parts.find((part) => part.type === "month")
        ?.value,
    );

    const day = Number(
      parts.find((part) => part.type === "day")
        ?.value,
    );

    return Date.UTC(year, month - 1, day);
  };

  const today = getCalendarTimestamp(new Date());

  const eventDay =
    getCalendarTimestamp(eventDate);

  const days = Math.round(
    (eventDay - today) / 86400000,
  );

  if (days < 0) return "Past event";

  if (days === 0) return "Today";

  if (days === 1) return "Tomorrow";

  return `in ${days} days`;
};



// ======================================================
// EXTRACT EMOJI AND TITLE
// ======================================================

export const extractEmojiAndTitle = (
  value: string,
): {
  icon: string;
  title: string;
} => {
  const text = value.trim();

  if (!text) {
    return {
      icon: "",
      title: "",
    };
  }

  const segmenter = new Intl.Segmenter(
    undefined,
    {
      granularity: "grapheme",
    },
  );

  const firstSegment = Array.from(
    segmenter.segment(text),
  )[0]?.segment;

  const hasEmoji =
    firstSegment &&
    /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3/u.test(
      firstSegment,
    );

  if (hasEmoji && firstSegment) {
    return {
      icon: firstSegment,

      title: text
        .slice(firstSegment.length)
        .trim(),
    };
  }

  return {
    icon: "",

    title: text,
  };
};

// ======================================================
// GENERATE GOOGLE MAPS DIRECTIONS URL
// ======================================================

export const getGoogleMapsDirectionsUrl = (
  googleMapsLink?: string | null,

  venueName?: string | null,

  address?: string | null,

  latitude?: number | null,

  longitude?: number | null,
): string | null => {

  // ====================================================
  // STEP 1 - CHECK SAVED GOOGLE MAPS URL
  // ====================================================

  const savedLink =
    googleMapsLink?.trim();

  if (savedLink) {
    try {
      const url = new URL(savedLink);

      const hostname =
        url.hostname.toLowerCase();

      const isGoogleMaps =
        hostname === "maps.google.com" ||
        hostname === "maps.app.goo.gl" ||
        (
          (
            hostname === "google.com" ||
            hostname === "www.google.com"
          ) &&
          (
            url.pathname === "/maps" ||
            url.pathname.startsWith("/maps/")
          )
        ) ||
        (
          hostname === "goo.gl" &&
          url.pathname.startsWith("/maps/")
        );

      const isGenericLink =
        (
          url.pathname === "/" ||
          url.pathname === "/maps" ||
          url.pathname === "/maps/"
        ) &&
        !url.search &&
        !url.hash;

      if (
        url.protocol === "https:" &&
        isGoogleMaps &&
        !isGenericLink
      ) {
        return url.href;
      }
    } catch {
      // Invalid URL.
      // Continue with generated directions.
    }
  }

  // ====================================================
  // STEP 2 - CHECK VALID COORDINATES
  // ====================================================

  const hasCoordinates =
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180 &&
    !(latitude === 0 && longitude === 0);

  if (hasCoordinates) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      `${latitude},${longitude}`,
    )}`;
  }

  // ====================================================
  // STEP 3 - GENERATE URL USING VENUE AND ADDRESS
  // ====================================================

  const destination = [
    venueName?.trim(),
    address?.trim(),
  ]
    .filter(Boolean)
    .join(", ");

  if (!destination) {
    return null;
  }

  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    destination,
  )}`;
};

// ======================================================
// FORMAT EVENT DATE AND TIME
// ======================================================

export const formatEventDateAndTime = (
  value?: string | null,

  timezone?: string | null,
): string => {
  const date = parseEventDate(value);

  if (!date) {
    return "";
  }

  return new Intl.DateTimeFormat(
    "en-IN",
    {
      weekday: "short",

      day: "numeric",

      month: "short",

      hour: "numeric",

      minute: "2-digit",

      hour12: true,

      timeZone:
        getValidTimezone(timezone),
    },
  ).format(date);
};

// ======================================================
// FORMAT GOOGLE CALENDAR DATE
// ======================================================

export const formatGoogleCalendarDate = (
  value?: string | null,
): string => {
  const date = parseEventDate(value);

  if (!date) {
    return "";
  }

  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
};

// ======================================================
// GENERATE GOOGLE CALENDAR URL
// ======================================================

export const getGoogleCalendarUrl = ({
  title,

  description,

  location,

  startDateTime,

  endDateTime,

  timezone,
}: {
  title: string;

  description?: string | null;

  location?: string | null;

  startDateTime?: string | null;

  endDateTime?: string | null;

  timezone?: string | null;
}): string | null => {

  const startDate =
    parseEventDate(startDateTime);

  const endDate =
    parseEventDate(endDateTime);

  // Both valid dates are required

  if (
    !title.trim() ||
    !startDate ||
    !endDate ||
    endDate.getTime() <= startDate.getTime()
  ) {
    return null;
  }

  const formattedStartDate =
    formatGoogleCalendarDate(
      startDateTime,
    );

  const formattedEndDate =
    formatGoogleCalendarDate(
      endDateTime,
    );

  const calendarParams =
    new URLSearchParams({
      action: "TEMPLATE",

      text: title.trim(),

      dates:
        `${formattedStartDate}/${formattedEndDate}`,

      details:
        description?.trim() || "",

      location:
        location?.trim() || "",

      ctz:
        getValidTimezone(timezone),
    });

  return (
    "https://calendar.google.com/calendar/render?" +
    calendarParams.toString()
  );
};

// ======================================================
// MAP EVENT AFTER EXPERIENCE DATA
// ======================================================

export const mapEventAfterExperienceData = (
  event: EventDetailsApi,
): EventAfterExperienceData => {

  // ====================================================
  // STEP 1 - GET DYNAMIC API DATA
  // ====================================================

  const afterEventLines = [
    ...new Set(
      getStringArray(event.afterEventLine),
    ),
  ];

  // ====================================================
  // STEP 2 - EXTRACT EMOJI AND TITLE
  // ====================================================

  const steps: EventAfterExperienceStep[] =
    afterEventLines
      .map((value) => {

        const {
          icon,
          title,
        } = extractEmojiAndTitle(value);

        return {
          icon: icon || "✨",

          title,
        };
      })
      .filter(
        (step) => step.title.length > 0,
      )
      .map((step, index) => ({
        id: index + 1,

        icon: step.icon,

        title: step.title,
      }));

  // ====================================================
  // STEP 3 - RETURN SECTION DATA
  // ====================================================

  return {
    steps,

    totalSteps: steps.length,
  };
};
