
import type {
  EventDetailsApi,
} from "../types/event-details.types";

// ======================================================
// FORMAT ENUM LABEL
// ======================================================

export const formatTripLabel = (
  value?: string | null,
): string => {
  if (!value) return "";

  return value
    .trim()
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) =>
      char.toUpperCase(),
    );
};

// ======================================================
// TRANSPORT ICON
// ======================================================

const getTransportIcon = (
  travelBy?: string | null,
) => {
  const value = travelBy?.toUpperCase() ?? "";

  if (value.includes("BUS")) return "🚌";

  if (value.includes("TRAIN")) return "🚆";

  if (
    value.includes("CAB") ||
    value.includes("CAR")
  ) {
    return "🚙";
  }

  if (
    value.includes("FLIGHT") ||
    value.includes("AIR")
  ) {
    return "✈️";
  }

  if (value.includes("BOAT")) return "🚤";

  return "🚐";
};

// ======================================================
// DESTINATION ICON
// ======================================================

const getDestinationIcon = (
  icon?: string | null,
) => {
  if (!icon) return "📍";

  const icons: Record<string, string> = {
    beach: "🏖️",
    mountain: "🏔️",
    forest: "🌳",
    city: "🏙️",
    temple: "🛕",
    lake: "🏞️",
    camping: "🏕️",
    waterfall: "💧",
  };

  return (
    icons[icon.toLowerCase()] ||
    (/\p{Extended_Pictographic}/u.test(icon)
      ? icon
      : "📍")
  );
};

// ======================================================
// FORMAT DAY DATE
// ======================================================

const getTripDayDate = (
  startDateTime: string | null | undefined,
  dayNumber: number,
  timezone?: string | null,
): string => {
  if (!startDateTime || dayNumber < 1) {
    return "";
  }

  const start = new Date(startDateTime);

  if (!Number.isFinite(start.getTime())) {
    return "";
  }

  try {
    const parts = new Intl.DateTimeFormat(
      "en-GB",
      {
        timeZone: timezone || "Asia/Kolkata",
        year: "numeric",
        month: "numeric",
        day: "numeric",
      },
    ).formatToParts(start);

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

    const date = new Date(
      Date.UTC(
        year,
        month - 1,
        day + dayNumber - 1,
      ),
    );

    return new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    })
      .format(date)
      .replace(/,/g, "")
      .toUpperCase();

  } catch {
    return "";
  }
};

// ======================================================
// FORMAT EVENT TIME
// ======================================================

const formatEventTime = (
  value?: string | null,
  timezone?: string | null,
) => {
  if (!value) return "";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  try {
    return new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: timezone || "Asia/Kolkata",
    }).format(date).toUpperCase();

  } catch {
    return "";
  }
};

// ======================================================
// VALIDATE MAP URL
// ======================================================

const getSafeMapUrl = (
  value?: string | null,
) => {
  if (!value) return null;

  try {
    const url = new URL(value);

    return url.protocol === "https:" ||
      url.protocol === "http:"
      ? url.href
      : null;

  } catch {
    return null;
  }
};

// ======================================================
// MAP TRIP ITINERARY
// ======================================================

export const mapEventTripItinerary = (
  event: EventDetailsApi,
) => {
  if (
    event.eventDurationType !== "MULTI_DAY" ||
    !event.tripDetails
  ) {
    return null;
  }

  const trip = event.tripDetails;

  const transportIcon = getTransportIcon(
    trip.travelBy,
  );

  // ====================================================
  // MAP ALL DAYS
  // ====================================================

  const days = [...(trip.days ?? [])]
    .sort((a, b) => a.dayNumber - b.dayNumber)
    .map((day) => {
      const stops = [...(day.stops ?? [])]
        .sort(
          (a, b) =>
            a.sortOrder - b.sortOrder,
        );

      const games = [...(day.games ?? [])]
        .sort(
          (a, b) =>
            a.sortOrder - b.sortOrder,
        );

      const meals = Array.from(
        new Set(day.mealsIncluded ?? []),
      ).map(formatTripLabel);

      const stay =
        day.stay ??
        trip.stays?.find(
          (item) => item.id === day.stayId,
        ) ??
        null;

      const nightType =
        day.nightType?.toUpperCase() ?? "";

      let nightTitle = "";
      let nightIcon = "🌙";

      if (nightType === "STAY") {
        nightTitle =
          stay?.stayName ||
          trip.stayTile ||
          "Overnight stay";

        nightIcon = "🛏️";

      } else if (
        nightType.includes("BUS") ||
        nightType.includes("TRANSIT") ||
        nightType.includes("JOURNEY")
      ) {
        nightTitle =
          `Overnight · ${
            formatTripLabel(trip.travelBy) ||
            "Journey"
          }`;

        nightIcon = transportIcon;

      } else if (
        nightType === "RETURN_HOME"
      ) {
        nightTitle = "Home";
        nightIcon = "🏠";

      } else {
        nightTitle = formatTripLabel(
          day.nightType,
        );
      }

      return {
        id: day.id,

        dayNumber: day.dayNumber,

        dateLabel: getTripDayDate(
          event.startDateTime,
          day.dayNumber,
          event.timezone,
        ),

        headline:
          day.headline ||
          `Day ${day.dayNumber}`,

        photoUrl:
          day.photoUrl ||
          stops.find(
            (stop) => stop.photoUrl,
          )?.photoUrl ||
          null,

        highlightPhotos: Array.from(
          new Set(
            (day.highlightPhotos ?? [])
              .filter(Boolean),
          ),
        ),

        stops,
        games,
        meals,
        stay,

        stopCount: stops.length,
        gameCount: games.length,
        mealCount: meals.length,

        level: formatTripLabel(day.level),

        nightType,
        nightTitle,
        nightIcon,
      };
    });

  // ====================================================
  // TRIP NIGHT COUNTS
  // ====================================================

  const stayNights = days.filter(
    (day) => day.nightType === "STAY",
  ).length;

  const travelNights = days.filter(
    (day) =>
      day.nightType.includes("BUS") ||
      day.nightType.includes("TRANSIT") ||
      day.nightType.includes("JOURNEY"),
  ).length;

  const totalDays =
    trip.totalDays || days.length;

  const summaryParts = [
    `${totalDays} ${
      totalDays === 1 ? "day" : "days"
    }`,
  ];

  if (stayNights > 0) {
    summaryParts.push(
      `${stayNights} ${
        stayNights === 1
          ? "stay night"
          : "stay nights"
      }`,
    );
  }

  if (travelNights > 0) {
    summaryParts.push(
      `${travelNights} ${
        travelNights === 1
          ? "travel night"
          : "travel nights"
      }`,
    );
  }

  return {
    totalDays,
    stayNights,
    travelNights,

    summary: summaryParts.join(" · "),

    transportIcon,

    transportLabel: formatTripLabel(
      trip.travelBy,
    ),

    vehicle: trip.vehicle ?? "",

    pickup: {
      city: trip.pickupCity ?? "",

      point: trip.pickupPoint ?? "",

      exactSpot: trip.exactPickupSpot ?? "",

      mapsLink: getSafeMapUrl(
        trip.pickupMapsLink,
      ),

      time: formatEventTime(
        event.startDateTime,
        event.timezone,
      ),
    },

    destination: {
      name: trip.destinationPlace ?? "",

      area: trip.destinationArea ?? "",

      icon: getDestinationIcon(
        trip.destinationIcon,
      ),
    },

    drop: {
      city: trip.dropCity ?? "",

      point: trip.dropPoint ?? "",

      time: formatEventTime(
        event.endDateTime,
        event.timezone,
      ),
    },

    journeyThere: trip.journeyThere ?? "",

    journeyBack: trip.journeyBack ?? "",

    roomSharing: formatTripLabel(
      trip.roomSharing,
    ),

    stayDescription: trip.stayTile ?? "",

    mealsDescription: trip.mealsTile ?? "",

    days,
  };
};

// ======================================================
// MAPPED TYPES
// ======================================================

export type MappedTripItinerary =
  NonNullable<
    ReturnType<typeof mapEventTripItinerary>
  >;

export type MappedTripDay =
  MappedTripItinerary["days"][number];
