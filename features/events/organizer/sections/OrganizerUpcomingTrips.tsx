
import OrganizerTripCard from "../components/OrganizerTripCard";

import OrganizerHorizontalScroll from "../components/OrganizerHorizontalScroll";

import type {
  OrganizerUpcomingTrip,
} from "../types/organizer-profile.types";

type OrganizerUpcomingTripsProps = {
  trips: OrganizerUpcomingTrip[] | null;
};

export default function OrganizerUpcomingTrips({
  trips,
}: OrganizerUpcomingTripsProps) {
  const upcomingTrips = (trips ?? []).filter(
    (trip) =>
      trip.eventId &&
      trip.eventDateId &&
      trip.title,
  );

  if (upcomingTrips.length === 0) {
    return null;
  }

  return (
    <OrganizerHorizontalScroll
      title="Upcoming trips"
      className="gap-3 pb-4 sm:gap-4"
    >

      {upcomingTrips.map((trip) => (
        <div
          key={`${trip.eventId}-${trip.eventDateId}`}
          className="
            flex
            w-[83%]
            min-w-0
            shrink-0
            snap-start
            flex-col
            sm:w-[calc((100%-16px)/2)]
            lg:w-[calc((100%-16px)/2)]
            xl:w-[calc((100%-32px)/3)]
          "
        >

          <OrganizerTripCard trip={trip} />

        </div>
      ))}

    </OrganizerHorizontalScroll>
  );
}
