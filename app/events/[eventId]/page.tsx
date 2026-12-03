
import type { Metadata } from "next";

import EventDetailsContainer from "@/features/events/details/components/EventDetailsContainer";

// ======================================================
// PAGE METADATA
// ======================================================

export const metadata: Metadata = {
  title: "Event Details | Welvors",

  description:
    "Explore event experiences, meet new people, and book your next Welvors event.",
};

// ======================================================
// PAGE PROPS
// ======================================================

type EventDetailsPageProps = {
  params: Promise<{
    eventId: string;
  }>;
};

// ======================================================
// EVENT DETAILS PAGE
// ======================================================

export default async function EventDetailsPage({
  params,
}: EventDetailsPageProps) {
  const { eventId } = await params;

  return (
    <EventDetailsContainer
      key={eventId}
      eventId={eventId}
    />
  );
}
