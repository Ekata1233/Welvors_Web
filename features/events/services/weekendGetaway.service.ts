import axios from "axios";

import type {
  NearbyEventsApiResponse,
} from "../types/nearby-event.types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

export const getWeekendGetaways = async (
  page = 1,
  limit = 20,
  signal?: AbortSignal,
) => {
  const response =
    await axios.get<NearbyEventsApiResponse>(
      `${API_BASE_URL}/users-event/events/get-all`,
      {
        params: {
          type: "all",

          eventDurationType: "MULTI_DAY",

          page,

          limit,
        },

        signal,
      },
    );

  if (!response.data.success) {
    throw new Error(
      response.data.message ||
        "Unable to fetch destinations.",
    );
  }

  return response.data.data;
};