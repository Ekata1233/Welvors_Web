
import type {
  EventDetailsApi,
  EventDetailsApiPhoto,
  EventPhotoType,
  EventHeroData,
  EventHighlightPhoto,
  EventExperienceData,
  EventExperienceStep,
  EventInclusionsData,
  EventInclusionItem,
  EventHostSectionData,
  EventHostProfileData,
  EventOrganizerProfileData,
  EventMeetingPointData,
  EventLocationInfo,
  EventBeforeYouGoData,
  EventBeforeYouGoItem,
  EventHighlightsData,
  EventSafetyOptionItem,
  EventSafetySectionData,
  EventFAQItem,
  EventPolicyItem,
  EventFAQsSectionData,
  EventWhyJoinData,
  EventWhyJoinBenefit,
  EventWhyJoinVenue,
  EventTripPlaceApi,
  EventJoiningUser,
  EventTicketAvailability,
  EventReviewApi,
  EventRatingDistribution,
} from "../types/event-details.types";

import {
  formatEventDate,
  formatEventDay,
  formatEventTime,
  formatEventTimeRange,
  formatEventDuration,
  formatEventCurrency,
  getDiscountedPrice,
  getUpcomingEventDate,
  toNumber,
  formatOverviewDate,
  formatDaysRemaining,
  getStringArray,
  extractEmojiAndTitle,
  getGoogleMapsDirectionsUrl,
  formatEnumLabel,
  formatEventDateAndTime,
  parseEventDate,
  getGoogleCalendarUrl,
} from "./event-details.utils";

// ======================================================
// GET SORTED EVENT PHOTOS
// ======================================================

export const getEventPhotos = (
  event: EventDetailsApi,
  photoType: EventPhotoType,
): EventDetailsApiPhoto[] => {
  return [...(event.photos ?? [])]
    .filter(
      (photo) =>
        photo.photoType === photoType &&
        typeof photo.photoUrl === "string" &&
        photo.photoUrl.trim().length > 0,
    )
    .sort(
      (a, b) => a.sortOrder - b.sortOrder,
    );
};

// ======================================================
// MAP HERO DATA
// ======================================================

export const mapEventHeroData = (
  event: EventDetailsApi,
): EventHeroData => {
  const eventImages = getEventPhotos(
    event,
    "EVENT",
  ).map((photo) => photo.photoUrl);

  return {
    id: event.id,

    title: event.title ?? "",

    // Temporary category ID display.
    // Later we can use event.category?.label.

    
category: event.category?.label ?? "",
categoryIcon: event.category?.icon ?? "",
    description: event.tagline ?? "",

    images: eventImages,

    isFavourite: event.isFavourite ?? false,
  };
};

// ======================================================
// MAP COMMON EVENT DATE DATA
// ======================================================

export const mapEventDateData = (
  event: EventDetailsApi,
) => {
  const eventDate =
    getUpcomingEventDate(event);

  const startDateTime =
    eventDate?.startDateTime ?? null;

  const endDateTime =
    eventDate?.endDateTime ?? null;

  const timezone =
    eventDate?.timezone ??
    event.timezone ??
    "Asia/Kolkata";

  return {
    eventDateId: eventDate?.id ?? null,

    startDateTime,
    endDateTime,
    timezone,

    date: formatEventDate(
      startDateTime,
      timezone,
    ),

    day: formatEventDay(
      startDateTime,
      timezone,
    ),

    startTime: formatEventTime(
      startDateTime,
      timezone,
    ),

    endTime: formatEventTime(
      endDateTime,
      timezone,
    ),

    time: formatEventTimeRange(
      startDateTime,
      endDateTime,
      timezone,
    ),

    duration: formatEventDuration(
      startDateTime,
      endDateTime,
    ),

    gateOpensAt: formatEventTime(
      eventDate?.gateOpensAt,
      timezone,
    ),
  };
};

// ======================================================
// MAP EVENT PRICING DATA
// ======================================================

export const mapEventPricingData = (
  event: EventDetailsApi,
) => {
  const currency = event.currency || "INR";

  const womenPrice = getDiscountedPrice(
    event.womenEntryPrice,
    event.womenDiscountedPrice,
    event.womenDiscountPercentage,
  );

  const menPrice = getDiscountedPrice(
    event.menEntryPrice,
    event.menDiscountedPrice,
    event.menDiscountPercentage,
  );

  const otherPrice = getDiscountedPrice(
    event.otherEntryPrice,
    event.otherDiscountedPrice,
    event.otherDiscountPercentage,
  );

  const couplePrice = getDiscountedPrice(
    event.coupleEntryPrice,
    event.coupleDiscountedPrice,
    event.coupleDiscountPercentage,
  );

  return {
    currency,

    priceType: event.priceType,

    women: {
      capacity: event.womenCapacity,

      originalPrice: toNumber(
        event.womenEntryPrice,
      ),

      price: womenPrice,

      discountPercentage: toNumber(
        event.womenDiscountPercentage,
      ),

      formattedPrice: formatEventCurrency(
        womenPrice,
        currency,
      ),
    },

    men: {
      capacity: event.menCapacity,

      originalPrice: toNumber(
        event.menEntryPrice,
      ),

      price: menPrice,

      discountPercentage: toNumber(
        event.menDiscountPercentage,
      ),

      formattedPrice: formatEventCurrency(
        menPrice,
        currency,
      ),
    },

    other: {
      capacity: event.otherCapacity,

      originalPrice: toNumber(
        event.otherEntryPrice,
      ),

      price: otherPrice,

      discountPercentage: toNumber(
        event.otherDiscountPercentage,
      ),

      formattedPrice: formatEventCurrency(
        otherPrice,
        currency,
      ),
    },

    couple: {
      capacity: event.coupleCapacity,

      originalPrice: toNumber(
        event.coupleEntryPrice,
      ),

      price: couplePrice,

      discountPercentage: toNumber(
        event.coupleDiscountPercentage,
      ),

      formattedPrice: formatEventCurrency(
        couplePrice,
        currency,
      ),
    },
  };
};

// ======================================================
// MAP EVENT HIGHLIGHT PHOTOS
// ======================================================

export const mapEventHighlightPhotos = (
  event: EventDetailsApi,
): EventHighlightPhoto[] => {
  return getEventPhotos(
    event,
    "HIGHLIGHT",
  ).map((photo, index) => ({
    id: photo.id,

    imageUrl: photo.photoUrl,

    alt: `${event.title ?? "Event"} highlight ${index + 1}`,
  }));
};

// ======================================================
// MAP EVENT FAQS
// ======================================================

// ======================================================
// MAP EVENT FAQS
// ======================================================

export const mapEventFAQs = (
  event: EventDetailsApi,
): EventFAQItem[] => {

  return [...(event.faqs ?? [])]
    .sort(
      (a, b) =>
        a.sortOrder - b.sortOrder,
    )
    .map((faq) => ({
      id: faq.id,

      question:
        faq.question?.trim() || "",

      answer:
        faq.answer?.trim() || "",
    }))
    .filter(
      (faq) =>
        faq.question.length > 0 &&
        faq.answer.length > 0,
    );
};

// ======================================================
// MAP EVENT POLICIES
// ======================================================

export const mapEventPolicies = (
  event: EventDetailsApi,
): EventPolicyItem[] => {

  const policies: EventPolicyItem[] = [];

  // ====================================================
  // 1. CANCELLATION POLICY
  // ====================================================

  const cancellationPolicy =
    formatEnumLabel(event.cancellationPolicy);

  const cancellationDescription =
    event.cancellationDescription?.trim() || "";

  if (
    cancellationPolicy ||
    cancellationDescription
  ) {

    const description = [
      cancellationPolicy
        ? `Policy type: ${cancellationPolicy}`
        : "",

      cancellationDescription,
    ]
      .filter(Boolean)
      .join("\n\n");

    policies.push({
      id: "cancellation-policy",

      icon: "📋",

      title: "Cancellation Policy",

      description,
    });
  }

  // ====================================================
  // 2. REFUND POLICY
  // ====================================================

  const refundPolicy =
    event.refundPolicy?.trim() || "";

  if (refundPolicy) {

    policies.push({
      id: "refund-policy",

      icon: "💳",

      title: "Refund Policy",

      description: refundPolicy,
    });
  }

  // ====================================================
  // 3. RESCHEDULING POLICY
  // ====================================================

  const reschedulingPolicy =
    event.reschedulingPolicy?.trim() || "";

  if (reschedulingPolicy) {

    policies.push({
      id: "rescheduling-policy",

      icon: "📅",

      title: "Rescheduling Policy",

      description: reschedulingPolicy,
    });
  }

  // ====================================================
  // 4. EVENT RULES
  // ====================================================

  const rules = [
    ...new Set(
      getStringArray(event.rules),
    ),
  ];

  if (rules.length > 0) {

    policies.push({
      id: "event-rules",

      icon: "📝",

      title: "Event Rules",

      description: rules
        .map((rule) => `• ${rule}`)
        .join("\n"),
    });
  }

  return policies;
};
// ======================================================
// MAP EVENT FAQS AND POLICIES SECTION
// ======================================================

export const mapEventFAQsData = (
  event: EventDetailsApi,
): EventFAQsSectionData => {

  return {
    faqs: mapEventFAQs(event),

    policies: mapEventPolicies(event),
  };
};
// ======================================================
// MAP EVENT OVERVIEW DATA
// ======================================================

export const mapEventOverviewData = (
  event: EventDetailsApi,
) => {
  // ====================================================
  // STEP 1 - EVENT DATE AND TIME
  // ====================================================

  const dateData = mapEventDateData(event);

  const startDateTime =
    dateData.startDateTime ??
    event.startDateTime;

  const endDateTime =
    dateData.endDateTime ??
    event.endDateTime;

  const timezone =
    dateData.timezone ??
    event.timezone ??
    "Asia/Kolkata";

  const date = formatOverviewDate(
    startDateTime,
    timezone,
  );

  const day =
    dateData.day ||
    event.startDay ||
    formatEventDay(
      startDateTime,
      timezone,
    );

  const daysRemaining = formatDaysRemaining(
    startDateTime,
    timezone,
  );

  const dateSubtitle = [
    day,
    daysRemaining,
  ]
    .filter(Boolean)
    .join(" · ");

  const time = formatEventTimeRange(
    startDateTime,
    endDateTime,
    timezone,
  );

  const duration = formatEventDuration(
    startDateTime,
    endDateTime,
  );

  // ====================================================
  // STEP 2 - VENUE OR MULTI DAY TRIP LOCATION
  // ====================================================

  const venueName =
    event.venue?.venueName?.trim() ||
    event.tripDetails?.destinationPlace?.trim() ||
    "";

  const fullAddress =
    event.venue?.fullAddress?.trim() ||
    event.tripDetails?.destinationArea?.trim() ||
    "";

  // ====================================================
  // STEP 3 - GOOGLE MAPS LINK
  // ====================================================

  const latitude =
    event.venue?.latitude;

  const longitude =
    event.venue?.longitude;

  const hasCoordinates =
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    Math.abs(latitude) <= 90 &&
    Math.abs(longitude) <= 180 &&
    !(latitude === 0 && longitude === 0);

  const mapQuery = hasCoordinates
    ? `${latitude},${longitude}`
    : [venueName, fullAddress]
        .filter(Boolean)
        .join(", ");

  let googleMapsLink = "";

  const savedMapsLink =
    event.venue?.googleMapsLink?.trim();

  if (savedMapsLink) {
    try {
      const url = new URL(savedMapsLink);

      if (
        url.protocol === "https:" ||
        url.protocol === "http:"
      ) {
        googleMapsLink = url.toString();
      }
    } catch {
      googleMapsLink = "";
    }
  }

  // Generate location-specific map link when
  // the saved link is missing or generic.

  if (
    !googleMapsLink ||
    /^https?:\/\/(maps\.google\.com|www\.google\.com\/maps)\/?$/.test(
      googleMapsLink,
    )
  ) {
    googleMapsLink = mapQuery
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          mapQuery,
        )}`
      : "";
  }

  // ====================================================
  // STEP 4 - EVENT CAPACITY
  // ====================================================

  const capacities = [
    {
      type: "MEN",
      label: "Men",
      value: event.menCapacity,
    },
    {
      type: "WOMEN",
      label: "Women",
      value: event.womenCapacity,
    },
    {
      type: "OTHER",
      label: "Other",
      value: event.otherCapacity,
    },
    {
      type: "COUPLE",
      label: "Couples",
      value: event.coupleCapacity,
    },
  ].filter(
    (
      item,
    ): item is {
      type: string;
      label: string;
      value: number;
    } =>
      typeof item.value === "number" &&
      Number.isFinite(item.value) &&
      item.value >= 0,
  );

  const capacitySubtitle = capacities
    .map(
      (item) =>
        `${item.value} ${item.label}`,
    )
    .join(" · ");

  const totalCapacity =
    event.totalCapacity ?? null;

  // ====================================================
  // STEP 5 - RETURN OVERVIEW DATA
  // ====================================================

  return {
    date,
    day,
    daysRemaining,
    dateSubtitle,

    time,
    duration,

    venueName,
    fullAddress,
    googleMapsLink,

    totalCapacity,

    capacities,
    capacitySubtitle,
  };
};


// ======================================================
// MAP EVENT EXPERIENCE DATA
// ======================================================

export const mapEventExperienceData = (
  event: EventDetailsApi,
): EventExperienceData => {
  // ====================================================
  // STEP 1 - SORT EXPERIENCE STEPS
  // ====================================================

  const sortedExperience = [
    ...(event.experience ?? []),
  ].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );

  // ====================================================
  // STEP 2 - MAP API DATA TO UI DATA
  // ====================================================

  const steps: EventExperienceStep[] =
    sortedExperience.map((step, index) => ({
      id: step.id,

      stepNumber: index + 1,

      icon: step.icon?.trim() || null,

      image: step.photoUrl?.trim() || null,

      time: step.time?.trim() || "",

      title: step.title?.trim() || "",

      description:
        step.description?.trim() || "",

      tags: [
        ...new Set(getStringArray(step.tags)),
      ],

      location:
        step.location?.trim() || "",

      sortOrder: step.sortOrder,
    }));

  // ====================================================
  // STEP 3 - RETURN EXPERIENCE DATA
  // ====================================================

  return {
    subtitle:
      event.experienceSubtitle?.trim() || "",

    steps,
  };
};



// ======================================================
// INCLUSION ICON BACKGROUND COLORS
// ======================================================

const INCLUSION_BACKGROUND_COLORS = [
  "#FDE4E9",
  "#EEE8FF",
  "#E4F3FF",
  "#FFF1DC",
  "#E4F6ED",
  "#FDEAE3",
];

// ======================================================
// MAP EVENT INCLUSIONS DATA
// ======================================================

export const mapEventInclusionsData = (
  event: EventDetailsApi,
): EventInclusionsData => {
  // ====================================================
  // STEP 1 - GET INCLUDED ITEMS
  // ====================================================

  const includedValues = [
    ...new Set(getStringArray(event.included)),
  ];

  // ====================================================
  // STEP 2 - MAP INCLUDED ITEMS
  // ====================================================

  const included: EventInclusionItem[] =
    includedValues
      .map((item, index) => {
        const { icon, title } =
          extractEmojiAndTitle(item);

        return {
          id: `included-${index}`,

          icon: icon || "✓",

          title,

          background:
            INCLUSION_BACKGROUND_COLORS[
              index %
                INCLUSION_BACKGROUND_COLORS.length
            ],
        };
      })
      .filter(
        (item) => item.title.length > 0,
      );

  // ====================================================
  // STEP 3 - MAP NOT INCLUDED ITEMS
  // ====================================================

  const notIncluded = [
    ...new Set(
      getStringArray(event.notIncluded)
        .map((item) => {
          const { title } =
            extractEmojiAndTitle(item);

          return title;
        })
        .filter(Boolean),
    ),
  ];

  // ====================================================
  // STEP 4 - RETURN INCLUSIONS DATA
  // ====================================================

  return {
    included,
    notIncluded,
  };
};

// ======================================================
// MAP EVENT HOST AND ORGANIZER DATA
// ======================================================

export const mapEventHostData = (
  event: EventDetailsApi,
): EventHostSectionData => {
  // ====================================================
  // STEP 1 - HOST INFORMATION
  // ====================================================

  const hostId =
    event.hostId ??
    event.host?.id ??
    null;

 const fullName =
  event.host?.fullName?.trim() ||
  event.hostTitle?.trim() ||
  "Event Host";

  const profilePhoto =
    event.hostPhotoUrl?.trim() || null;

 const designation =
  event.host?.fullName?.trim()
    ? event.hostTitle?.trim() || ""
    : "";

  const speciality =
    event.hostSpeciality?.trim() || "";

  const languages = [
    ...new Set(
      getStringArray(event.hostLanguages),
    ),
  ];

  const message =
    event.hostMessage?.trim() || "";

  const hostedEvents =
    event.host?.totalEvents ?? null;

  const hostRating = toNumber(
    event.host?.averageRating,
  );

  const hasHost = Boolean(
    hostId ||
    fullName ||
    profilePhoto ||
    designation ||
    speciality ||
    languages.length ||
    message,
  );

  const host: EventHostProfileData | null =
    hasHost
      ? {
          id: hostId,

          fullName:
            fullName || "Event Host",

          profilePhoto,

          designation,

          speciality,

          hostedEvents,

          rating: hostRating,

          languages,

          message,
        }
      : null;

  // ====================================================
  // STEP 2 - ORGANIZER INFORMATION
  // ====================================================

  const organizerData = event.organizer;

  let organizer: EventOrganizerProfileData | null =
    null;

  if (organizerData?.businessId) {
    organizer = {
      id: organizerData.businessId,

      name:
        organizerData.brandName?.trim() ||
        organizerData.legalName?.trim() ||
        "Event Organiser",

      logo:
        organizerData.logoUrl?.trim() ||
        null,

      isVerified:
        organizerData.isVerifiedOrganizer ===
        true,

      totalEvents:
        organizerData.totalEvents ?? null,

      rating: toNumber(
        organizerData.averageRating,
      ),
    };
  }

  // ====================================================
  // STEP 3 - RETURN COMPLETE SECTION DATA
  // ====================================================

  return {
    host,
    organizer,
  };
};


// ======================================================
// MAP EVENT MEETING POINT DATA
// ======================================================

export const mapEventMeetingPointData = (
  event: EventDetailsApi,
): EventMeetingPointData | null => {

  // ====================================================
  // STEP 1 - GET VENUE
  // ====================================================

  const venue = event.venue;

  if (!venue) {
    return null;
  }

  // ====================================================
  // STEP 2 - VENUE BASIC INFORMATION
  // ====================================================

  const venueName =
    venue.venueName?.trim() || "";

  const address =
    venue.fullAddress?.trim() || "";

  const photoUrl =
    venue.photoUrl?.trim() || null;

  const distanceFromCity =
    venue.distanceFromCity?.trim() || "";

  // ====================================================
  // STEP 3 - MEETING INFORMATION
  // ====================================================

  const information: EventLocationInfo[] = [
    {
      icon: "📍",

      title: "Meeting Point",

      description:
        venue.exactMeetingPoint?.trim() || "",
    },

    {
      icon: "🏛️",

      title: "Landmark",

      description:
        venue.landmark?.trim() || "",
    },

    {
      icon: "🅿️",

      title: "Parking",

      description:
        venue.parking?.trim() || "",
    },

    {
      icon: "🚌",

      title: "Public Transport",

      description:
        venue.publicTransport?.trim() || "",
    },
  ].filter(
    (item) => item.description.length > 0,
  );

  // ====================================================
  // STEP 4 - GOOGLE MAPS DIRECTIONS
  // ====================================================

  const directionsUrl =
    getGoogleMapsDirectionsUrl(
      venue.googleMapsLink,

      venueName,

      address,

      venue.latitude,

      venue.longitude,
    );

  // ====================================================
  // STEP 5 - CHECK AVAILABLE DATA
  // ====================================================

  const hasLocationData = Boolean(
    venueName ||
    address ||
    photoUrl ||
    distanceFromCity ||
    information.length ||
    directionsUrl,
  );

  if (!hasLocationData) {
    return null;
  }

  // ====================================================
  // STEP 6 - RETURN MAPPED DATA
  // ====================================================

  return {
    venueName,

    address,

    photoUrl,

    distanceFromCity,

    directionsUrl,

    information,
  };
};




// ======================================================
// MAP EVENT BEFORE YOU GO DATA
// ======================================================

export const mapEventBeforeYouGoData = (
  event: EventDetailsApi,
): EventBeforeYouGoData => {

  // ====================================================
  // STEP 1 - GET EVENT DATE INFORMATION
  // ====================================================

  const dateData =
    mapEventDateData(event);

  const startDateTime =
    dateData.startDateTime ??
    event.startDateTime ??
    null;

  const endDateTime =
    dateData.endDateTime ??
    event.endDateTime ??
    null;

  const timezone =
    dateData.timezone ||
    event.timezone ||
    "Asia/Kolkata";

  const eventDay =
    formatEventDay(
      startDateTime,
      timezone,
    ) ||
    event.startDay?.trim() ||
    "";

  // ====================================================
  // STEP 2 - DYNAMIC SUBTITLE
  // ====================================================

  const subtitle = eventDay
    ? `Everything you need for ${eventDay}`
    : "Everything you need for your event";

  // ====================================================
  // STEP 3 - INITIALIZE PREPARATION ITEMS
  // ====================================================

  const items: EventBeforeYouGoItem[] =
    [];

  // ====================================================
  // STEP 4 - DRESS CODE
  // ====================================================

  const dressCode =
    formatEnumLabel(event.dressCode);

  if (dressCode) {
    items.push({
      id: "dress-code",

      icon: "👔",

      title: "Dress Code",

      description: dressCode,

      background: "#FDE4E9",

      additionalLines: [],
    });
  }

  // ====================================================
  // STEP 5 - GROUP CHAT INFORMATION
  // ====================================================

  const groupChatTitle =
    event.groupChatTitle?.trim() || "";

  const groupChatDescription =
    event.groupChatDescription?.trim() || "";

  const groupChatOpensAt =
    formatEventDateAndTime(
      event.groupChatOpensAt,
      timezone,
    );

  if (
    groupChatTitle ||
    groupChatDescription ||
    groupChatOpensAt
  ) {
    items.push({
      id: "group-chat",

      icon: "💬",

      title:
        groupChatTitle ||
        "Event Group Chat",

      description:
        groupChatDescription,

      background: "#EEE8FF",

      additionalLines:
        groupChatOpensAt
          ? [
              `Opens on ${groupChatOpensAt}`,
            ]
          : [],
    });
  }

  // ====================================================
  // STEP 6 - REMINDER INFORMATION
  // ====================================================

  const reminderTitle =
    event.reminderTitle?.trim() || "";

  const reminderDescription =
    event.reminderDescription?.trim() || "";

  // Convert reminder dates into timestamps,
  // remove duplicates and sort chronologically.

  const reminderTimestamps = [
    ...new Set(
      getStringArray(event.reminderTimes)
        .map((value) =>
          parseEventDate(value)?.getTime(),
        )
        .filter(
          (value): value is number =>
            typeof value === "number" &&
            Number.isFinite(value),
        ),
    ),
  ].sort((a, b) => a - b);

  const reminderTimes =
    reminderTimestamps
      .map((timestamp) =>
        formatEventDateAndTime(
          new Date(timestamp).toISOString(),
          timezone,
        ),
      )
      .filter(Boolean);

  if (
    reminderTitle ||
    reminderDescription ||
    reminderTimes.length > 0
  ) {
    items.push({
      id: "event-reminders",

      icon: "🔔",

      title:
        reminderTitle ||
        "Event Reminders",

      description:
        reminderDescription,

      background: "#FFF1DC",

      additionalLines:
        reminderTimes,
    });
  }

  // ====================================================
  // STEP 7 - CALENDAR EVENT LOCATION
  // ====================================================

  const calendarLocation = [
    event.venue?.venueName?.trim(),

    event.venue?.fullAddress?.trim(),
  ]
    .filter(Boolean)
    .join(", ");

  const tripLocation = [
    event.tripDetails?.pickupPoint?.trim(),

    event.tripDetails?.pickupCity?.trim(),
  ]
    .filter(Boolean)
    .join(", ");

  // ====================================================
  // STEP 8 - CALENDAR EVENT DESCRIPTION
  // ====================================================

  const calendarDescription = [
    event.tagline?.trim(),

    event.about?.trim(),

    dressCode
      ? `Dress Code: ${dressCode}`
      : "",

    reminderDescription,
  ]
    .filter(Boolean)
    .join("\n\n");

  // ====================================================
  // STEP 9 - GENERATE GOOGLE CALENDAR URL
  // ====================================================

  const calendarUrl =
    getGoogleCalendarUrl({
      title:
        event.title?.trim() || "",

      description:
        calendarDescription,

      location:
        calendarLocation ||
        tripLocation,

      startDateTime,

      endDateTime,

      timezone,
    });

  // ====================================================
  // STEP 10 - RETURN COMPLETE UI DATA
  // ====================================================

  return {
    subtitle,

    items,

    calendarUrl,
  };
};
// ======================================================
// MAP EVENT HIGHLIGHTS SECTION
// ======================================================

export const mapEventHighlightsData = (
  event: EventDetailsApi,
): EventHighlightsData => {

  const caption =
    event.highlightsCaption?.trim() || "";

  const photos =
    mapEventHighlightPhotos(event);

  return {
    caption,

    photos,
  };
};
// ======================================================
// MAP EVENT SAFETY SECTION DATA
// ======================================================

export const mapEventSafetyData = (
  event: EventDetailsApi,
): EventSafetySectionData => {

  // STEP 1 - GET DYNAMIC SAFETY OPTIONS

  const safetyOptions = [
    ...new Set(
      getStringArray(event.safetyOptions)
        .map((option) => option.toUpperCase()),
    ),
  ];

  // STEP 2 - FORMAT SAFETY OPTIONS

  const items: EventSafetyOptionItem[] =
    safetyOptions
      .map((option) => ({
        id: option,

        title: formatEnumLabel(option),
      }))
      .filter((item) => item.title.length > 0);

  // STEP 3 - RETURN DATA

  return {
    items,

    totalMeasures: items.length,
  };
};


// ======================================================
// MAP EVENT WHY JOIN SECTION
// ======================================================

export const mapEventWhyJoinData = (
  event: EventDetailsApi,
): EventWhyJoinData => {

  // ====================================================
  // STEP 1 - GET VENUE DATA
  // ====================================================

  const eventVenue = event.venue;

  // ====================================================
  // STEP 2 - MAP WHY JOIN BENEFITS
  // ====================================================

  const whySpecial = [
    ...new Set(
      getStringArray(eventVenue?.whySpecial),
    ),
  ];

  const benefits: EventWhyJoinBenefit[] =
    whySpecial
      .map((value, index) => {

        const {
          icon,
          title,
        } = extractEmojiAndTitle(value);

        return {
          id: `benefit-${index}`,

          icon: icon || "✨",

          title,
        };
      })
      .filter(
        (benefit) => benefit.title.length > 0,
      );

  // ====================================================
  // STEP 3 - GET EVENT DATE AND TIME
  // ====================================================

  const dateData =
    mapEventDateData(event);

  const startDateTime =
    event.startDateTime ??
    dateData.startDateTime;

  const endDateTime =
    event.endDateTime ??
    dateData.endDateTime;

  const timezone =
    event.timezone ||
    dateData.timezone ||
    "Asia/Kolkata";

  const time = formatEventTimeRange(
    startDateTime,
    endDateTime,
    timezone,
  );

  // ====================================================
  // STEP 4 - MAP VENUE PREVIEW
  // ====================================================

  let venue: EventWhyJoinVenue | null = null;

  if (eventVenue) {

    const venueName =
      eventVenue.venueName?.trim() || "";

    const fullAddress =
      eventVenue.fullAddress?.trim() || "";

    const photoUrl =
      eventVenue.photoUrl?.trim() || null;

    const about =
      event.about?.trim() || "";

    const tags = [
      ...new Set(
        getStringArray(eventVenue.tags),
      ),
    ];

    const hasVenueData = Boolean(
      venueName ||
      fullAddress ||
      photoUrl ||
      about ||
      tags.length > 0
    );

    if (hasVenueData) {

      venue = {
        venueName,

        fullAddress,

        photoUrl,

        about,

        time,

        tags,
      };
    }
  }

  // ====================================================
  // STEP 5 - RETURN SECTION DATA
  // ====================================================

  return {
    benefits,

    venue,
  };
};
// ======================================================
// MAP MULTI-DAY EVENT TRIP PLACES
// ======================================================
export const mapEventTripPlaces = (
  event: EventDetailsApi,
) => {

  if (event.eventDurationType !== "MULTI_DAY") {
    return [];
  }

  // Now TypeScript recognizes the places property.

  const places = event.tripDetails?.places ?? [];

  return [...places]
    .sort(
      (a, b) =>
        (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
    )
    .map((place) => ({

      id: place.id,

      icon: place.icon?.trim() || "📍",

      name: place.name?.trim() || "Trip destination",

      when: place.when?.trim() || "",

      whySpecial: Array.isArray(place.whySpecial)
        ? place.whySpecial.filter(Boolean).join(" · ")
        : place.whySpecial?.trim() || "",

      tags: Array.isArray(place.tags)
        ? Array.from(
            new Set(
              place.tags
                .map((tag) => tag.trim())
                .filter(Boolean),
            ),
          )
        : [],

      photoUrl: place.photoUrl?.trim() || null,

      sortOrder: place.sortOrder ?? 0,

    }));
};

// ======================================================
// EVENT PARTICIPANTS MAPPER
// ======================================================

export const mapEventParticipantsData = (
  event: EventDetailsApi,
) => {
  const bookingSummary = event.bookingSummary;

  const whosJoining = event.whosJoining;

  // ====================================================
  // DYNAMIC PARTICIPANTS
  // ====================================================

  const users: EventJoiningUser[] =
    whosJoining?.users ?? [];

  // Remove duplicate users

  const participants = Array.from(
    new Map(
      users.map((user) => [
        user.userId,
        user,
      ]),
    ).values(),
  );

  // ====================================================
  // DYNAMIC TICKET AVAILABILITY
  // ====================================================

  const ticketAvailability: EventTicketAvailability[] =
    (bookingSummary?.ticketAvailability ?? []).filter(
      (ticket) =>
        ticket.isAllowed &&
        ticket.status !== "NOT_ALLOWED",
    );

  // ====================================================
  // BOOKED USERS
  // ====================================================

  const totalBookedUsers =
    whosJoining?.totalBookedUsers ??
    bookingSummary?.totalBookedUsers ??
    participants.length;

  // ====================================================
  // OCCUPANCY PERCENTAGE
  // ====================================================

  const rawOccupancy =
    bookingSummary?.occupancyPercentage ?? 0;

  const occupancyPercentage =
    Number.isFinite(rawOccupancy)
      ? Math.min(
          100,
          Math.max(0, rawOccupancy),
        )
      : 0;

  // ====================================================
  // RETURN MAPPED DATA
  // ====================================================

  return {
    hasBookingSummary: Boolean(bookingSummary),

    hasJoiningData: Boolean(whosJoining),

    participants,

    ticketAvailability,

    totalBookedUsers,

    totalBookings:
      bookingSummary?.totalBookings ?? 0,

    totalBookedTickets:
      bookingSummary?.totalBookedTickets ?? 0,

    totalBookedSeats:
      bookingSummary?.totalBookedSeats ?? 0,

    totalReservedSeats:
      bookingSummary?.totalReservedSeats ?? 0,

    totalCapacity:
      bookingSummary?.totalCapacity ?? 0,

    totalAvailableSeats:
      bookingSummary?.totalAvailableSeats ?? 0,

    totalWaitlistCount:
      bookingSummary?.totalWaitlistCount ?? 0,

    occupancyPercentage,

    isBookingOpen:
      bookingSummary?.isBookingOpen ?? false,

    waitlistEnabled:
      bookingSummary?.waitlistEnabled ?? false,

    balanceNote:
      bookingSummary?.balanceNote ?? "",
  };
};

// ======================================================
// RELATED EVENTS MAPPER
// ======================================================

export const mapRelatedEventsData = (
  event: EventDetailsApi,
) => {
  const relatedEvents = (
    event.relatedEvents ?? []
  ).filter(
    (item) =>
      item.id &&
      item.eventDateId &&
      item.title?.trim(),
  );

  return {
    totalEvents:
      event.relatedEventsCount ??
      relatedEvents.length,

    events: relatedEvents.map((item) => ({
      id: item.id,

      eventDateId: item.eventDateId,

      title: item.title,

      photoUrl: item.photoUrl ?? "",

      totalCapacity: item.totalCapacity,

      status: item.status,

      eventDateStatus: item.eventDateStatus,

      startDateTime: item.startDateTime,

      endDateTime: item.endDateTime,

      date: item.date,

      day: item.day,

      startTime: item.startTime,

      endTime: item.endTime,
    })),
  };
};



// ======================================================
// EVENT RATING AND REVIEWS MAPPER
// ======================================================

export const mapEventReviewsData = (
  event: EventDetailsApi,
) => {

  // ====================================================
  // STEP 1 - GET API DATA
  // ====================================================

  const ratingAndReviews = event.ratingAndReviews;

  const apiReviews: EventReviewApi[] =
    ratingAndReviews?.reviews ?? [];

  // ====================================================
  // STEP 2 - AVERAGE RATING
  // ====================================================

  const rawAverageRating =
    ratingAndReviews?.averageRating ?? 0;

  const averageRating = Number.isFinite(rawAverageRating)
    ? Math.min(5, Math.max(0, rawAverageRating))
    : 0;

  // ====================================================
  // STEP 3 - TOTAL REVIEWS
  // ====================================================

  const totalReviews =
    ratingAndReviews?.totalReviews ??
    apiReviews.length;

  // ====================================================
  // STEP 4 - VALID RATINGS
  // ====================================================

  const validRatings = apiReviews.filter(
    (review) =>
      Number.isInteger(review.rating) &&
      review.rating >= 1 &&
      review.rating <= 5,
  );

  // ====================================================
  // STEP 5 - RATING DISTRIBUTION
  // ====================================================

  const distribution: EventRatingDistribution[] =
    [5, 4, 3, 2, 1].map((stars) => {

      const count = validRatings.filter(
        (review) => review.rating === stars,
      ).length;

      const percentage =
        validRatings.length > 0
          ? (count / validRatings.length) * 100
          : 0;

      return {
        stars,
        count,
        percentage,
      };
    });

  // ====================================================
  // STEP 6 - MAP REVIEW CARDS
  // ====================================================

  const reviews = apiReviews.map(
    (review: EventReviewApi) => {

      const photos = (review.photos ?? []).filter(
        (photo) =>
          typeof photo === "string" &&
          photo.trim().length > 0,
      );

      return {
        id: review.id,

        userId: review.userId,

        name:
          review.user?.fullName?.trim() ||
          "Guest",

        profilePhoto:
          review.user?.photoUrl ?? "",

        eventPhoto:
          photos[0] ?? "",

        photos,

        rating: Number.isFinite(review.rating)
          ? Math.min(5, Math.max(0, review.rating))
          : 0,

        title:
          review.title?.trim() ?? "",

        review:
          review.review?.trim() ?? "",
      };
    },
  );

  // ====================================================
  // STEP 7 - FINAL RESPONSE
  // ====================================================

  return {
    ratingSummary: {
      averageRating,
      totalReviews,
      distribution,
    },

    reviews,

    hasRatingData: Boolean(ratingAndReviews),

    hasCompleteDistribution:
      totalReviews === validRatings.length,
  };
};
