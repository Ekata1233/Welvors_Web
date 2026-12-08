
import CategoryEventCard from "../components/CategoryEventCard";

import type {
  CategoryEventItem,
} from "../types/categoryEvents.types";

interface CategoryEventsGridProps {
  events: CategoryEventItem[];
  onToggleLike?: (event: CategoryEventItem) => void;
}

export default function CategoryEventsGrid({
  events,
  onToggleLike,
}: CategoryEventsGridProps) {
  return (
    <section className="w-full min-w-0">

      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {events.map((event) => (
          <div
            key={`${event.eventId}-${event.eventDateId}`}
            className="min-w-0"
          >
            <CategoryEventCard
              event={event}
              onToggleLike={onToggleLike}
            />
          </div>
        ))}

      </div>

    </section>
  );
}
