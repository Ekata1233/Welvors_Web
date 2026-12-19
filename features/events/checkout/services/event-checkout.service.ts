import axios from "axios";
import { createSessionApi } from "@/lib/sessionApi";

import { getToken } from "@/features/login/services/login.service";

import type {
  CheckoutCalculateRequest,
  CheckoutCalculateResponse,
} from "../types/event-checkout.types";

// ======================================================
// API CONFIGURATION
// ======================================================

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

const checkoutApi = createSessionApi({
  baseURL: API_BASE_URL,

  timeout: 30000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ======================================================
// CALCULATE EVENT CHECKOUT
// ======================================================

export const calculateEventCheckout = async (
  eventId: string,
  payload: CheckoutCalculateRequest,
  signal?: AbortSignal,
): Promise<CheckoutCalculateResponse> => {

  const token = getToken();

  // Validate authentication.

  if (!token) {
    throw new Error(
      "Please log in to continue checkout.",
    );
  }

  // Validate event ID.

  if (!eventId?.trim()) {
    throw new Error("Event ID is required.");
  }

  // Validate event date ID.

  if (!payload.eventDateId?.trim()) {
    throw new Error("Event date ID is required.");
  }

  // Validate selected tickets.

  const tickets = payload.tickets.filter(
    (ticket) =>
      Number.isInteger(ticket.quantity) &&
      ticket.quantity > 0,
  );

  if (tickets.length === 0) {
    throw new Error(
      "Please select at least one ticket.",
    );
  }

  const requestBody: CheckoutCalculateRequest = {
    eventDateId: payload.eventDateId,
    tickets,
  };

  try {

    console.log(
      "[CHECKOUT CALCULATE REQUEST]",
      requestBody,
    );

    const response =
      await checkoutApi.post<CheckoutCalculateResponse>(
        `/users-event/events/${encodeURIComponent(eventId)}/checkout/calculate`,

        requestBody,

        {
          signal,

          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

    if (!response.data.success) {
      throw new Error(
        response.data.message ||
          "Checkout calculation failed.",
      );
    }

    console.log(
      "[CHECKOUT CALCULATE RESPONSE]",
      response.data,
    );

    return response.data;

  } catch (error: unknown) {

    // Ignore cancelled requests.

    if (axios.isCancel(error)) {
      throw error;
    }

    if (axios.isAxiosError(error)) {

      const message =
        error.response?.data?.message;

      throw new Error(
        typeof message === "string"
          ? message
          : "Unable to calculate checkout amount.",
      );
    }

    throw error;
  }
};