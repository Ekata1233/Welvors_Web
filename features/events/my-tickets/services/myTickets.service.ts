import axios from "axios";
import { createSessionApi } from "@/lib/sessionApi";

import { getToken } from "@/features/login/services/login.service";

import type {
  GetMyTicketsParams,
  MyTicketsApiResponse,
  MyTicketsData,
} from "../types/myTickets.types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

const myTicketsApi = createSessionApi({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export const getMyTickets = async ({
  tab = "upcoming",
  category = "all",
  page = 1,
  limit = 20,
  signal,
}: GetMyTicketsParams = {}): Promise<MyTicketsData> => {
  try {
    const token = getToken();

    if (!token) {
      throw new Error("Please log in to view your tickets.");
    }

    const response =
      await myTicketsApi.get<MyTicketsApiResponse>(
        "/users/events/my-tickets",
        {
          params: {
            tab,
            category,
            page,
            limit,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal,
        },
      );

    if (!response.data.success || !response.data.data) {
      throw new Error(
        response.data.message ||
          "Unable to fetch your tickets.",
      );
    }

    return response.data.data;
  } catch (error: unknown) {
    if (axios.isCancel(error)) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message;

      throw new Error(
        typeof message === "string"
          ? message
          : "Unable to fetch your tickets.",
      );
    }

    throw error;
  }
};