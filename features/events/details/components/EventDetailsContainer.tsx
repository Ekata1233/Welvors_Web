
"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import axios from "axios";

import {
  AlertCircle,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

import EventDetailsView from "./EventDetailsView";

import {
  getEventDetails,
  EventDetailsApiError,
} from "../services/event-details.service";

import type {
  EventDetailsApi,
} from "../types/event-details.types";

// ======================================================
// COMPONENT PROPS
// ======================================================

type EventDetailsContainerProps = {
  eventId: string;
};

// ======================================================
// LOADING COMPONENT
// ======================================================

function EventDetailsSkeleton() {
  return (
    <div className="min-h-screen w-full animate-pulse bg-[#FDFDFC]">
      {/* Hero Skeleton */}

      <div className="relative h-[420px] w-full bg-gray-200 md:h-[520px]">
        <div className="absolute inset-x-0 bottom-0 space-y-4 p-6 md:p-10">
          <div className="h-7 w-28 rounded-full bg-gray-300" />

          <div className="h-10 w-3/4 rounded-lg bg-gray-300 md:w-1/2" />

          <div className="h-5 w-2/3 rounded-lg bg-gray-300 md:w-1/3" />
        </div>
      </div>

      {/* Content Skeleton */}

      <div className="mx-auto w-full max-w-[1280px] space-y-7 px-4 pb-8 pt-4 md:px-8">
        {Array.from({ length: 4 }).map(
          (_, index) => (
            <div
              key={index}
              className="space-y-4 rounded-2xl border border-gray-100 bg-white p-5"
            >
              <div className="h-6 w-40 rounded-md bg-gray-200" />

              <div className="h-4 w-full rounded-md bg-gray-100" />

              <div className="h-4 w-4/5 rounded-md bg-gray-100" />

              <div className="h-4 w-3/5 rounded-md bg-gray-100" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

// ======================================================
// ERROR COMPONENT
// ======================================================

type EventDetailsErrorProps = {
  message: string;
  statusCode: number;
  onRetry: () => void;
};

function EventDetailsError({
  message,
  statusCode,
  onRetry,
}: EventDetailsErrorProps) {
  const isNotFound = statusCode === 404;

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#FDFDFC] px-4">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
          <AlertCircle
            size={30}
            className="text-red-500"
          />
        </div>

        <h2 className="mb-2 text-xl font-semibold text-gray-900">
          {isNotFound
            ? "Event unavailable"
            : "Unable to load event"}
        </h2>

        <p className="mb-6 text-sm leading-6 text-gray-500">
          {message}
        </p>

        <div className="flex flex-col gap-3">
          {!isNotFound && (
            <button
              type="button"
              onClick={onRetry}
              className="flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              <RefreshCw size={16} />

              Try again
            </button>
          )}

          <Link
            href="/events"
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <ArrowLeft size={16} />

            Back to events
          </Link>
        </div>
      </div>
    </div>
  );
}

// ======================================================
// MAIN EVENT DETAILS CONTAINER
// ======================================================

export default function EventDetailsContainer({
  eventId,
}: EventDetailsContainerProps) {
  const [event, setEvent] =
    useState<EventDetailsApi | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<EventDetailsApiError | null>(
      null,
    );

  const [retryCount, setRetryCount] =
    useState(0);

  // ====================================================
  // FETCH COMPLETE EVENT DETAILS
  // ====================================================

  useEffect(() => {
    const controller = new AbortController();

    let isActive = true;

    const fetchEventDetails = async () => {
      setLoading(true);
      setError(null);
      setEvent(null);

      try {
        const data = await getEventDetails(
          eventId,
          controller.signal,
        );

        if (
          !isActive ||
          controller.signal.aborted
        ) {
          return;
        }

        setEvent(data);
      } catch (err) {
        if (
          !isActive ||
          controller.signal.aborted ||
          axios.isCancel(err)
        ) {
          return;
        }

        if (
          err instanceof EventDetailsApiError
        ) {
          setError(err);
        } else {
          setError(
            new EventDetailsApiError(
              "Failed to load event details.",
            ),
          );
        }
      } finally {
        if (
          isActive &&
          !controller.signal.aborted
        ) {
          setLoading(false);
        }
      }
    };

    void fetchEventDetails();

    // Cleanup on unmount or event ID change.

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [eventId, retryCount]);

  // ====================================================
  // LOADING STATE
  // ====================================================

  if (loading) {
    return <EventDetailsSkeleton />;
  }

  // ====================================================
  // ERROR STATE
  // ====================================================

  if (error || !event) {
    return (
      <EventDetailsError
        message={
          error?.message ||
          "Event details are not available."
        }
        statusCode={
          error?.statusCode ?? 404
        }
        onRetry={() =>
          setRetryCount(
            (previous) => previous + 1,
          )
        }
      />
    );
  }
  // ====================================================
  // SUCCESS STATE
  // ====================================================

  return (
    <EventDetailsView
      key={event.id}
      event={event}
    />
  );
}
