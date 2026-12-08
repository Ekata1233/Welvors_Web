import axios from "axios";

import type {
  EventCategory,
  EventCategoryApiResponse,
} from "../types/event.types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

/* ==========================================================
   GET EVENT CATEGORIES
========================================================== */

export const getEventCategories = async (
  page: number = 1,
  limit: number = 20,
  signal?: AbortSignal
): Promise<EventCategory[]> => {
  const response = await axios.get<EventCategoryApiResponse>(
    `${API_BASE_URL}/event-partner/event-categories/get`,
    {
      params: {
        page,
        limit,
      },

      headers: {
        "Content-Type": "application/json",
      },

      timeout: 30000,

      signal,
    }
  );

  if (!response.data.success) {
    throw new Error(
      response.data.message ||
        "Failed to fetch event categories."
    );
  }

  const data = response.data.data;

  const categories = Array.isArray(data)
    ? data
    : data?.items ?? data?.categories;

  if (!Array.isArray(categories)) {
    throw new Error(
      "Invalid event categories API response."
    );
  }

  return categories
    .filter((category) => category.isActive !== false)

    .sort(
      (a, b) =>
        (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
    )

    .map((category) => ({
      id: category.id,

      name:
        category.name ||
        category.label ||
        category.value ||
        "",

      description: category.description ?? "",

      icon: category.icon ?? "",

      // Dynamic category image from backend
      image: category.imageUrl ?? "",
    }));
};