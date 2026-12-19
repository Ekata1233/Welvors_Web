import axios from "axios";
import { createSessionApi } from "@/lib/sessionApi";

import {
  getToken,
} from "@/features/login/services/login.service";

import type {
  BookingSummaryApiResponse,
  BookingSummaryData,
} from "../types/bookingSummary.types";

// ======================================================
// API CONFIGURATION
// ======================================================

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

const bookingSummaryApi = createSessionApi({
  baseURL: API_BASE_URL,

  timeout: 30000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ======================================================
// GET AUTHORIZATION HEADERS
// ======================================================

const getAuthorizationHeaders = () => {
  const token = getToken();

  console.log("[BOOKING SUMMARY AUTH]", {
    hasToken: Boolean(token),
  });

  if (!token) {
    throw new Error(
      "Please log in to view your booking.",
    );
  }

  return {
    Authorization: `Bearer ${token}`,
  };
};

// ======================================================
// GET BOOKING SUMMARY
// ======================================================

export const getBookingSummary = async (
  bookingId: string,
  signal?: AbortSignal,
): Promise<BookingSummaryData> => {
  try {

    // STEP 1 - VALIDATE BOOKING ID

    if (!bookingId?.trim()) {
      throw new Error("Booking ID is required.");
    }

    // STEP 2 - GET AUTHENTICATION HEADERS

    const headers = getAuthorizationHeaders();

    // STEP 3 - PREPARE API ENDPOINT

    const endpoint =
      `/user/event-bookings/${encodeURIComponent(
        bookingId,
      )}/payment-success`;

    console.log("[BOOKING SUMMARY REQUEST]", {
      bookingId,
      endpoint,
    });

    // STEP 4 - FETCH BOOKING DETAILS

    const response =
      await bookingSummaryApi.get<BookingSummaryApiResponse>(
        endpoint,
        {
          headers,
          signal,
        },
      );

    // STEP 5 - VALIDATE API RESPONSE

    if (
      !response.data.success ||
      !response.data.data
    ) {
      throw new Error(
        response.data.message ||
          "Unable to fetch booking details.",
      );
    }

    // STEP 6 - RETURN BOOKING DATA

    console.log("[BOOKING SUMMARY SUCCESS]", {
      success: response.data.success,
      bookingId: response.data.data.booking.bookingId,
      bookingStatus: response.data.data.booking.status,
      paymentStatus: response.data.data.booking.paymentStatus,
    });

    return response.data.data;

  } catch (error: unknown) {

    // HANDLE CANCELLED REQUEST

    if (axios.isCancel(error)) {
      throw error;
    }

    // HANDLE AXIOS ERROR

    if (axios.isAxiosError(error)) {

      const backendMessage =
        error.response?.data?.message;

      console.error("[BOOKING SUMMARY ERROR]", {
        status: error.response?.status,
        message: backendMessage,
      });

      throw new Error(
        typeof backendMessage === "string"
          ? backendMessage
          : "Unable to fetch booking summary.",
      );
    }

    // HANDLE STANDARD ERROR

    if (error instanceof Error) {
      throw error;
    }

    throw new Error(
      "Something went wrong while fetching booking details.",
    );
  }
};