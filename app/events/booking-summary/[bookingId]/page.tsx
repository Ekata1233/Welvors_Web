"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

import BookingSummaryView from "@/features/events/booking-summary/components/BookingSummaryView";

import {
  getBookingSummary,
} from "@/features/events/booking-summary/services/bookingSummary.service";

import type {
  BookingSummaryData,
} from "@/features/events/booking-summary/types/bookingSummary.types";

import BookingSummaryLoading from "./loading";

// ======================================================
// BOOKING SUMMARY PAGE
// ======================================================

export default function BookingSummaryPage() {

  const params = useParams<{
    bookingId: string;
  }>();

  const bookingId = params.bookingId;

  // ====================================================
  // STATES
  // ====================================================

  const [data, setData] =
    useState<BookingSummaryData | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [retryCount, setRetryCount] =
    useState(0);

  // ====================================================
  // FETCH BOOKING SUMMARY
  // ====================================================

  useEffect(() => {

    const controller = new AbortController();

    const fetchSummary = async () => {

      try {

        setLoading(true);

        setError("");

        setData(null);

        // ==============================================
        // STEP 1 - VALIDATE BOOKING ID
        // ==============================================

        if (!bookingId?.trim()) {

          throw new Error(
            "Booking ID is required.",
          );

        }

        console.log("[BOOKING SUMMARY PAGE]", {
          bookingId,
        });

        // ==============================================
        // STEP 2 - FETCH BOOKING DETAILS
        // ==============================================

        // Authentication is handled inside the service.
        // No localStorage token retrieval required here.

        const result = await getBookingSummary(
          bookingId,
          controller.signal,
        );

        // Prevent state updates after request cancellation.

        if (controller.signal.aborted) {
          return;
        }

        // ==============================================
        // STEP 3 - VALIDATE RESPONSE
        // ==============================================

        if (!result?.booking) {

          throw new Error(
            "Booking details not found.",
          );

        }

        // ==============================================
        // STEP 4 - STORE BOOKING DETAILS
        // ==============================================

        setData(result);

        console.log("[BOOKING SUMMARY LOADED]", {
          bookingId: result.booking.bookingId,
          bookingStatus: result.booking.status,
          paymentStatus: result.booking.paymentStatus,
        });

      } catch (err: unknown) {

        // Ignore cancelled requests.

        if (
          axios.isCancel(err) ||
          controller.signal.aborted
        ) {
          return;
        }

        console.error(
          "[BOOKING SUMMARY PAGE ERROR]",
          err,
        );

        // Handle Axios errors.

        if (axios.isAxiosError(err)) {

          const backendMessage =
            err.response?.data?.message;

          setError(
            typeof backendMessage === "string"
              ? backendMessage
              : "Unable to fetch booking summary.",
          );

        } else if (err instanceof Error) {

          setError(err.message);

        } else {

          setError(
            "Something went wrong. Please try again.",
          );

        }

      } finally {

        if (!controller.signal.aborted) {

          setLoading(false);

        }

      }

    };

    void fetchSummary();

    // Cleanup API request when component unmounts.

    return () => {

      controller.abort();

    };

  }, [bookingId, retryCount]);

  // ====================================================
  // LOADING STATE
  // ====================================================

  if (loading) {

    return <BookingSummaryLoading />;

  }

  // ====================================================
  // ERROR STATE
  // ====================================================

  if (error || !data) {

    return (
      <main
        className="
          mx-auto
          flex
          min-h-[60vh]
          w-full
          max-w-[1440px]
          items-center
          justify-center
          px-5
        "
      >

        <div
          className="
            w-full
            max-w-[450px]
            rounded-[24px]
            border
            border-[#EEE8E4]
            bg-white
            p-8
            text-center
          "
        >

          <h2 className="text-[20px] font-bold text-[#202020]">

            Unable to load booking

          </h2>

          <p
            role="alert"
            className="mt-3 text-[14px] text-[#908B85]"
          >

            {error || "Booking details not found."}

          </p>

          <button
            type="button"
            onClick={() =>
              setRetryCount((prev) => prev + 1)
            }
            className="
              mt-5
              cursor-pointer
              rounded-full
              bg-[#D43D69]
              px-6
              py-3
              text-[14px]
              font-bold
              text-white
              transition-all
              hover:brightness-105
              active:scale-[0.98]
            "
          >

            Try again

          </button>

        </div>

      </main>
    );

  }

  // ====================================================
  // BOOKING SUMMARY VIEW
  // ====================================================

  return (
    <BookingSummaryView data={data} />
  );

}