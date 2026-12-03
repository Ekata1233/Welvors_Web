
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import EventCheckoutView from "./EventCheckoutView";

import {
  getToken,
  removeToken,
} from "@/features/login/services/login.service";

import {
  getEventDetails,
  EventDetailsApiError,
} from "../../details/services/event-details.service";

import type {
  EventDetailsApi,
} from "../../details/types/event-details.types";

type EventCheckoutContainerProps = {
  eventId: string;
};

export default function EventCheckoutContainer({
  eventId,
}: EventCheckoutContainerProps) {

  const router = useRouter();

  const [event, setEvent] =
    useState<EventDetailsApi | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {

    const controller = new AbortController();

    let isActive = true;

    const checkoutUrl =
      `/events/${encodeURIComponent(eventId)}/checkout`;

    const loginUrl =
      `/login?redirect=${encodeURIComponent(checkoutUrl)}`;

    const loadCheckout = async () => {

      setLoading(true);
      setError(null);
      setEvent(null);

      const token = getToken();

      if (!token) {
        router.replace(loginUrl);
        return;
      }

      try {

        const response = await getEventDetails(
          eventId,
          controller.signal,
        );

        if (!isActive) {
          return;
        }

        if (!response.isAuthenticated) {
          removeToken();
          router.replace(loginUrl);
          return;
        }

        setEvent(response);
        setLoading(false);

      } catch (error) {

        if (
          !isActive ||
          controller.signal.aborted
        ) {
          return;
        }

        if (
          error instanceof EventDetailsApiError &&
          error.statusCode === 401
        ) {
          removeToken();
          router.replace(loginUrl);
          return;
        }

        setError(
          error instanceof Error
            ? error.message
            : "Unable to load checkout details.",
        );

        setLoading(false);
      }
    };

    void loadCheckout();

    return () => {
      isActive = false;
      controller.abort();
    };

  }, [eventId, router]);

  // ====================================================
  // LOADING STATE
  // ====================================================

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">

        <div className="flex flex-col items-center gap-4">

          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#FDE4E9] border-t-[#EE4D78]" />

          <p className="text-[14px] font-medium text-[#908B85]">
            Preparing your checkout...
          </p>

        </div>

      </div>
    );
  }

  // ====================================================
  // ERROR STATE
  // ====================================================

  if (error || !event) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">

        <h2 className="text-[21px] font-bold text-[#202020]">
          Checkout unavailable
        </h2>

        <p className="text-[14px] text-[#908B85]">
          {error || "Event details not found."}
        </p>

        <Link
          href={`/events/${encodeURIComponent(eventId)}`}
          className="rounded-xl bg-[#EE4D78] px-5 py-3 text-sm font-bold text-white"
        >
          Back to Event
        </Link>

      </div>
    );
  }

  return (
    <EventCheckoutView
      key={event.id}
      event={event}
    />
  );
}
