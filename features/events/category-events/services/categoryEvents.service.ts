
import axios from "axios";
import { createSessionApi } from "@/lib/sessionApi";

import { getToken } from "@/features/login/services/login.service";

import type {
  CategoryEventsApiResponse,
  CategoryEventsData,
  GetCategoryEventsParams,
} from "../types/categoryEvents.types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

const categoryEventsApi = createSessionApi({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getCategoryEvents = async ({
  categoryId,
  page = 1,
  limit = 20,
  when = "any",
  budget = "any",
  signal,
}: GetCategoryEventsParams): Promise<CategoryEventsData> => {
  try {
    if (!categoryId?.trim()) {
      throw new Error("Category ID is required.");
    }

    const token = getToken();

    const headers = token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};

    const params = {
      type: "all",
      categoryId,
      page,
      limit,
      when,
      budget,
    };

    console.log("[CATEGORY EVENTS REQUEST]", params);

    const response =
      await categoryEventsApi.get<CategoryEventsApiResponse>(
        "/users-event/events/get-all",
        {
          params,
          headers,
          signal,
        }
      );

    if (!response.data.success || !response.data.data) {
      throw new Error(
        response.data.message ||
          "Unable to fetch category events."
      );
    }

    console.log("[CATEGORY EVENTS SUCCESS]", {
      categoryId,
      resultCount: response.data.data.resultCount,
      pagination: response.data.data.pagination,
    });

    return response.data.data;
  } catch (error: unknown) {
    if (axios.isCancel(error)) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message;

      console.error("[CATEGORY EVENTS ERROR]", {
        status: error.response?.status,
        message,
      });

      throw new Error(
        typeof message === "string"
          ? message
          : "Unable to load category events."
      );
    }

    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Something went wrong.");
  }
};
