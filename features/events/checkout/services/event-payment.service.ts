
import axios from "axios";
import { createSessionApi } from "@/lib/sessionApi";

import {
  getToken,
} from "@/features/login/services/login.service";

import type {
  CreateEventPaymentOrderRequest,
  CreateEventPaymentOrderResponse,
  VerifyEventPaymentRequest,
  VerifyEventPaymentResponse,
} from "../types/event-payment.types";

// ======================================================
// API CONFIGURATION
// ======================================================

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

const paymentApi = createSessionApi({

  baseURL: API_BASE_URL,

  timeout: 30000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },

});

// ======================================================
// GET AUTHORIZATION HEADER
// ======================================================

const getAuthorizationHeaders = () => {

  const token = getToken();

  if (!token) {

    throw new Error(
      "Please log in to continue payment.",
    );

  }

  return {

    Authorization: `Bearer ${token}`,

  };

};

// ======================================================
// HANDLE API ERROR
// ======================================================

const handlePaymentApiError = (
  error: unknown,
  fallbackMessage: string,
): never => {

  if (axios.isAxiosError(error)) {

    const backendMessage =
      error.response?.data?.message;

    throw new Error(
      typeof backendMessage === "string"
        ? backendMessage
        : fallbackMessage,
    );

  }

  if (error instanceof Error) {

    throw error;

  }

  throw new Error(fallbackMessage);

};

// ======================================================
// CREATE EVENT PAYMENT ORDER
// ======================================================

export const createEventPaymentOrder = async (
  payload: CreateEventPaymentOrderRequest,
): Promise<CreateEventPaymentOrderResponse> => {

  try {

    // Validate event ID.

    if (!payload.eventId?.trim()) {

      throw new Error(
        "Event ID is required.",
      );

    }

    // Validate event date ID.

    if (!payload.eventDateId?.trim()) {

      throw new Error(
        "Event date ID is required.",
      );

    }

    // Prepare selected tickets.

    const tickets = payload.tickets.filter(
      (ticket) =>
        Number.isInteger(ticket.quantity) &&
        ticket.quantity > 0,
    );

    if (
      tickets.length === 0 ||
      tickets.length !== payload.tickets.length
    ) {

      throw new Error(
        "Invalid ticket selection.",
      );

    }

    // Prepare API payload.

    const requestBody: CreateEventPaymentOrderRequest = {

      purpose: "EVENT_BOOKING",

      eventId: payload.eventId,

      eventDateId: payload.eventDateId,

      tickets,

    };

    // Call create order API.

    const response =
      await paymentApi.post<CreateEventPaymentOrderResponse>(
        "/payment/create-order",

        requestBody,

        {
          headers: getAuthorizationHeaders(),
        },
      );

    // Validate response.

    if (
      !response.data.success ||
      !response.data.data
    ) {

      throw new Error(
        response.data.message ||
          "Unable to create payment order.",
      );

    }

    const order = response.data.data;

    // Validate Razorpay order details.

    if (
      !order.razorpayOrderId ||
      !order.razorpayKeyId ||
      !order.currency ||
      !order.bookingId ||
      !Number.isSafeInteger(order.amount) ||
      order.amount <= 0
    ) {

      throw new Error(
        "Invalid payment order received.",
      );

    }

    return response.data;

  } catch (error: unknown) {

    return handlePaymentApiError(
      error,
      "Unable to create payment order.",
    );

  }

};

// ======================================================
// VERIFY EVENT PAYMENT
// ======================================================

export const verifyEventPayment = async (
  payload: VerifyEventPaymentRequest,
): Promise<VerifyEventPaymentResponse> => {

  try {

    // Validate Razorpay payment details.

    if (
      !payload.razorpay_payment_id ||
      !payload.razorpay_order_id ||
      !payload.razorpay_signature
    ) {

      throw new Error(
        "Invalid Razorpay payment details.",
      );

    }

    const requestBody: VerifyEventPaymentRequest = {

      razorpay_payment_id:
        payload.razorpay_payment_id,

      razorpay_order_id:
        payload.razorpay_order_id,

      razorpay_signature:
        payload.razorpay_signature,

    };

    // Call payment verification API.

    const response =
      await paymentApi.post<VerifyEventPaymentResponse>(
        "/payments/verify",

        requestBody,

        {
          headers: getAuthorizationHeaders(),
        },
      );

    if (!response.data.success) {

      throw new Error(
        response.data.message ||
          "Payment verification failed.",
      );

    }

    return response.data;

  } catch (error: unknown) {

    return handlePaymentApiError(
      error,
      "Unable to verify payment.",
    );

  }

};
