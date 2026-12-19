import type { Metadata } from "next";
import EventSearchProvider from "@/features/events/sections/EventSearchProvider";
import EventCategories from "@/features/events/sections/EventCategories";
import TrendingEvents from "@/features/events/sections/TrendingEvents";
import WeekendGetaways from "@/features/events/sections/WeekendGetaways";
import EventSafety from "@/features/events/sections/EventSafety";
import NearbyEvents from "@/features/events/sections/NearbyEvents";

export const metadata: Metadata = {
  title: "Explore Events | Welvors",
  description:
    "Discover exciting events and meaningful connections.",
};

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFC]">

      <div className="mx-auto max-w-[1280px] space-y-10 px-4 py-4 md:px-6">

        <EventSearchProvider>
          <EventCategories />
          <TrendingEvents />
          <WeekendGetaways />
          <EventSafety />
          <NearbyEvents />
        </EventSearchProvider>
      </div>

    </div>
  );
}