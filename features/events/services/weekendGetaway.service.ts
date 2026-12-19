import axios from "axios";

import type {
  NearbyEventApiItem,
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
  city?: string,
  search?: string,
): Promise<NearbyEventApiItem[]> => {
 const response =
  await axios.get<NearbyEventsApiResponse>(
    `${API_BASE_URL}/users-event/events/get-all`,
    {
      params: {
        city,
        search: search || undefined,
        page,
        limit,
        type: "trending",
        eventDurationType: "MULTI_DAY",
      },
      signal,
    },
  );

  console.log(
    "[GETAWAYS] API response:",
    response.data,
  );

  if (!response.data.success) {
    throw new Error(
      response.data.message ||
        "Unable to fetch getaways",
    );
  }

  const items = response.data.data?.items;

  if (!Array.isArray(items)) {
    throw new Error("Invalid getaway response");
  }

  console.log("[GETAWAYS] API items:", items);

  return items;
};