import axios from "axios";

import type {
  NearbyEventsApiResponse,
} from "../types/nearby-event.types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

export const getNearbyEvents = async (
  page = 1,
  limit = 20,
  signal?: AbortSignal,
  city?: string,
  search?: string,
) => {
  const response =
    await axios.get<NearbyEventsApiResponse>(
      `${API_BASE_URL}/users-event/events/get-all`,
      {
        params: {
          city,
          search: search || undefined,
          type: "weekend",
          page,
          limit,
        },

        signal,
      },
    );

  if (!response.data.success) {
    throw new Error(
      response.data.message ||
        "Failed to fetch nearby events",
    );
  }

  return response.data.data;
};