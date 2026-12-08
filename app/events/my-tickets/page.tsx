import type { Metadata } from "next";

import MyTicketsView from "@/features/events/my-tickets/components/MyTicketsView";

export const metadata: Metadata = {
  title: "My Tickets | Welvors",
  description:
    "Manage your Welvors event bookings and digital entry passes.",
};

export default function MyTicketsPage() {
  return <MyTicketsView />;
}