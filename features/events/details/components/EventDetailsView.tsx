
import EventHero from "../sections/EventHero";
import EventOverview from "../sections/EventOverview";
import EventWhyJoin from "../sections/EventWhyJoin";
import EventExperience from "../sections/EventExperience";
import EventAfterExperience from "../sections/EventAfterMeet";
import EventInclusions from "../sections/EventInclusions";
import EventParticipants from "../sections/EventParticipants";
import EventHost from "../sections/EventHost";
import EventMeeting from "../sections/EventMeetingPoint";
import EventBeforeYouGo from "../sections/EventBeforeYouGo";
import EventHighlights from "../sections/EventHighlights";
import EventSafety from "../sections/EventSafetyDetails";
import EventReviews from "../sections/EventReviews";
import EventFAQs from "../sections/EventFAQs";
import EventRecommendations from "../sections/RelatedEvents";

import EventBookingBar from "./EventBookingBar";
import EventTripItinerary from "./EventTripItinerary";

import {
  mapEventHeroData,
} from "../utils/event-details.mapper";

import type {
  EventDetailsApi,
} from "../types/event-details.types";

// ======================================================
// COMPONENT PROPS
// ======================================================

type EventDetailsViewProps = {
  event: EventDetailsApi;
};

// ======================================================
// EVENT DETAILS VIEW
// ======================================================

export default function EventDetailsView({
  event,
}: EventDetailsViewProps) {

  // ====================================================
  // PREPARE COMPONENT DATA
  // ====================================================

  const heroData = mapEventHeroData(event);

  const isMultiDay =
    event.eventDurationType === "MULTI_DAY";

  return (
    <div className="min-h-screen w-full bg-[#FDFDFC]">

      {/* ==============================================
          HERO - API INTEGRATED
      ============================================== */}

      <EventHero
        key={event.id}
        event={heroData}
      />

      {/* ==============================================
          FULL WIDTH RESPONSIVE EVENT DETAILS
      ============================================== */}

      <div className="mx-auto w-full min-w-0 max-w-[1440px] space-y-7 px-4 pt-4 pb-8 md:px-6 lg:space-y-9 lg:px-8 xl:px-10 2xl:px-12">

        {/* 01 - EVENT OVERVIEW */}

        <EventOverview event={event} />

        {/* 02 - WHY JOIN - COMMON FOR BOTH TYPES */}

        <EventWhyJoin event={event} />

        {/* ============================================
            03 - MULTI DAY TRIP ITINERARY

            Mobile / Tablet:
            Day and night stacked vertically.

            Laptop / PC:
            Day and night side by side.

            Only display for MULTI_DAY events.
        ============================================ */}

        {isMultiDay && (
          <div className="w-full min-w-0">

            <EventTripItinerary event={event} />

          </div>
        )}

        {/* 04 - EVENT EXPERIENCE */}

        <EventExperience event={event} />

        {/* 05 - AFTER EVENT EXPERIENCE */}

        <EventAfterExperience event={event} />

        {/* 06 - EVENT INCLUSIONS */}

        <EventInclusions event={event} />

        {/* 07 - EVENT PARTICIPANTS */}

        <EventParticipants event={event} />

        {/* 08 - EVENT HOST */}

        <EventHost event={event} />

        {/* 09 - EVENT MEETING POINT */}

        <EventMeeting event={event} />

        {/* 10 - BEFORE YOU GO */}

        <EventBeforeYouGo event={event} />

        {/* 11 - EVENT HIGHLIGHTS */}

        <EventHighlights event={event} />

        {/* 12 - EVENT SAFETY */}

        <EventSafety event={event} />

        {/* 13 - EVENT REVIEWS */}

       <EventReviews event={event} />

        {/* 14 - EVENT FAQS */}

        <EventFAQs event={event} />

        {/* 15 - RELATED EVENTS */}

        <EventRecommendations event={event} />

      </div>

      {/* ==============================================
          FIXED BOTTOM BOOKING BAR
      ============================================== */}

      <EventBookingBar event={event} />

    </div>
  );
}
