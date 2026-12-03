
import { Suspense } from "react";
import type { Metadata } from "next";

import EventCheckoutContainer from "@/features/events/checkout/components/EventCheckoutContainer";

// ======================================================
// PAGE METADATA
// ======================================================

export const metadata: Metadata = {
  title: "Event Checkout | Welvors",
  description: "Book your spot and complete your event checkout.",
};

// ======================================================
// PAGE PROPS
// ======================================================

type EventCheckoutPageProps = {
  params: Promise<{
    eventId: string;
  }>;
};

// ======================================================
// CHECKOUT LOADING SKELETON
// ======================================================

function EventCheckoutSkeleton() {
  return (
    <main className="min-h-screen w-full bg-[#FDFDFC]">

      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-6 px-4 py-6 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-8">

        {/* LEFT SECTION */}

        <div className="min-w-0 animate-pulse space-y-5">

          {/* Heading */}

          <div className="space-y-3">
            <div className="h-8 w-48 rounded-lg bg-[#EAE6E2]" />

            <div className="h-4 w-full max-w-72 rounded-lg bg-[#EAE6E2]" />
          </div>

          {/* Event summary */}

          <div className="flex gap-4 rounded-[24px] border border-[#EAE6E2] bg-white p-5">

            <div className="h-24 w-24 shrink-0 rounded-2xl bg-[#EAE6E2]" />

            <div className="flex-1 space-y-3">

              <div className="h-5 w-3/4 rounded-lg bg-[#EAE6E2]" />

              <div className="h-4 w-1/2 rounded-lg bg-[#EAE6E2]" />

              <div className="h-4 w-2/3 rounded-lg bg-[#EAE6E2]" />

            </div>

          </div>

          {/* Ticket selection */}

          <div className="space-y-4 rounded-[24px] border border-[#EAE6E2] bg-white p-5">

            <div className="h-6 w-36 rounded-lg bg-[#EAE6E2]" />

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-24 rounded-[18px] bg-[#F4F1EF]"
              />
            ))}

          </div>

        </div>

        {/* RIGHT SECTION */}

        <aside className="animate-pulse space-y-5 rounded-[24px] border border-[#EAE6E2] bg-white p-5">

          <div className="h-6 w-44 rounded-lg bg-[#EAE6E2]" />

          <div className="space-y-5 rounded-[22px] bg-[#F6F6F4] p-5">

            <div className="h-5 w-32 rounded-lg bg-[#EAE6E2]" />

            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between gap-4"
              >

                <div className="h-4 w-32 rounded-lg bg-[#EAE6E2]" />

                <div className="h-4 w-16 rounded-lg bg-[#EAE6E2]" />

              </div>
            ))}

            <div className="border-t border-dashed border-[#DDD8D3]" />

            <div className="flex justify-between">

              <div className="h-6 w-28 rounded-lg bg-[#EAE6E2]" />

              <div className="h-7 w-24 rounded-lg bg-[#EAE6E2]" />

            </div>

          </div>

          {/* Payment button */}

          <div className="h-[58px] w-full rounded-[18px] bg-[#F7CEDA]" />

          <div className="mx-auto h-4 w-40 rounded-lg bg-[#EAE6E2]" />

        </aside>

      </div>

    </main>
  );
}

// ======================================================
// DYNAMIC CHECKOUT CONTENT
// ======================================================

async function EventCheckoutContent({
  params,
}: EventCheckoutPageProps) {

  // Dynamic URL data accessed inside Suspense.

  const { eventId } = await params;

  return (
    <EventCheckoutContainer
      key={eventId}
      eventId={eventId}
    />
  );
}

// ======================================================
// EVENT CHECKOUT PAGE
// ======================================================

export default function EventCheckoutPage({
  params,
}: EventCheckoutPageProps) {

  return (
    <Suspense fallback={<EventCheckoutSkeleton />}>

      <EventCheckoutContent
        params={params}
      />

    </Suspense>
  );
}
