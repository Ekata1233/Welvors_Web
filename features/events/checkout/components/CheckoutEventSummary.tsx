
import { CalendarDays } from "lucide-react";

import type {
  EventSectionProps,
} from "../../details/types/event-details.types";

import {
  formatShortEventDate,
  formatEventTime,
} from "../../details/utils/event-details.utils";

import {
  getEventPhotos,
} from "../../details/utils/event-details.mapper";

export default function CheckoutEventSummary({
  event,
}: EventSectionProps) {

  const image =
    event.coverPhoto?.trim() ||
    getEventPhotos(event, "EVENT")[0]?.photoUrl ||
    null;

  const date = formatShortEventDate(
    event.startDateTime,
    event.timezone,
  );

  const time = formatEventTime(
    event.startDateTime,
    event.timezone,
  );

  const location =
    event.venue?.venueName ||
    event.tripDetails?.destinationPlace ||
    "";

  const details = [
    date,
    time,
    location,
  ].filter(Boolean).join(" · ");

  return (
    <article className="flex items-center gap-4 rounded-[22px] bg-[#F7F7F5] p-4">

      {/* ================= EVENT IMAGE ================= */}

      <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-[#FDE4E9] sm:h-[90px] sm:w-[90px]">

        {image ? (
          <img
            src={image}
            alt={event.title || "Event"}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <CalendarDays
            size={30}
            className="text-[#D7446B]"
          />
        )}

      </div>

      {/* ================= EVENT DETAILS ================= */}

      <div className="min-w-0 flex-1">

        <h2 className="break-words text-[18px] font-bold text-[#202020]">
          {event.title || "Event"}
        </h2>

        <p className="mt-1.5 text-[13px] leading-[20px] text-[#908B85]">
          {details}
        </p>

        {event.venue?.fullAddress && (
          <p className="mt-1 text-[12px] text-[#908B85]">
            {event.venue.fullAddress}
          </p>
        )}

      </div>

    </article>
  );
}
