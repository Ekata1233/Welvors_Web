
import axios from "axios";
import { createSessionApi } from "@/lib/sessionApi";

import {
  getToken,
} from "@/features/login/services/login.service";

import type {
  EventDetailsApi,
  EventDetailsApiResponse,
} from "../types/event-details.types";

// ======================================================
// API CONFIGURATION
// ======================================================

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

const api = createSessionApi({
  baseURL: API_BASE_URL,

  timeout: 30000,

  headers: {
    Accept: "application/json",
  },
});

// ======================================================
// API ERROR CLASS
// ======================================================

export class EventDetailsApiError extends Error {
  public readonly statusCode: number;

  constructor(
    message: string,
    statusCode = 500,
  ) {
    super(message);

    this.name = "EventDetailsApiError";
    this.statusCode = statusCode;
  }
}

// ======================================================
// GET EVENT DETAILS BY ID
// ======================================================

export const getEventDetails = async (
  eventId: string,
  signal?: AbortSignal,
): Promise<EventDetailsApi> => {
  if (!eventId?.trim()) {
    throw new EventDetailsApiError(
      "Event ID is required.",
      400,
    );
  }

  const token =
    typeof window !== "undefined"
      ? getToken()
      : null;

  const endpoint =
    `/users-event/events/${encodeURIComponent(eventId.trim())}/get`;

  try {
    const response =
      await api.get<EventDetailsApiResponse>(
        endpoint,
        {
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},

          signal,
        },
      );

    if (!response.data.success) {
      throw new EventDetailsApiError(
        response.data.message ||
          "Failed to fetch event details.",
        response.status,
      );
    }

    if (!response.data.data?.id) {
      throw new EventDetailsApiError(
        "Invalid event details response.",
        502,
      );
    }

    return response.data.data;
  } catch (error) {
    // Ignore cancelled requests.

    if (axios.isCancel(error)) {
      throw error;
    }

    if (error instanceof EventDetailsApiError) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      const status =
        error.response?.status ?? 0;

      const responseData =
        error.response?.data;

      const apiMessage =
        typeof responseData?.message === "string"
          ? responseData.message
          : null;

      if (status === 401) {
        throw new EventDetailsApiError(
          apiMessage ||
            "Your session is invalid or has expired.",
          401,
        );
      }

      if (status === 403) {
        throw new EventDetailsApiError(
          apiMessage ||
            "You do not have access to this event.",
          403,
        );
      }

      if (status === 404) {
        throw new EventDetailsApiError(
          apiMessage ||
            "This event is not available.",
          404,
        );
      }

      if (status === 0) {
        throw new EventDetailsApiError(
          "Unable to connect. Please check your internet connection and try again.",
          0,
        );
      }

      throw new EventDetailsApiError(
        apiMessage ||
          "Unable to fetch event details.",
        status,
      );
    }

    throw new EventDetailsApiError(
      "Something went wrong. Please try again.",
    );
  }
};

// ======================================================
// BACKWARD COMPATIBILITY
// ======================================================

// Existing imports will continue to work.

export {
  mapEventHeroData,
} from "../utils/event-details.mapper";
