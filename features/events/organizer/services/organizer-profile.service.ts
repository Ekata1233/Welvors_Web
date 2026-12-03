
import type {
  OrganizerProfileApiResponse,
  OrganizerProfileData,
} from "../types/organizer-profile.types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://dev-api.welvors.com/api"
).replace(/\/+$/, "");

// ======================================================
// GET ORGANIZER PROFILE
// ======================================================

export const getOrganizerProfile = async (
  businessId: string,
): Promise<OrganizerProfileData> => {

  if (!businessId?.trim()) {
    throw new Error("Business ID is required");
  }

  const url =
    `${API_BASE_URL}/users-event/organizer/` +
    `${encodeURIComponent(businessId)}/profile`;

  const response = await fetch(url, {
    method: "GET",

    headers: {
      Accept: "application/json",
    },

    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Unable to fetch organizer profile (${response.status})`,
    );
  }

  const result: OrganizerProfileApiResponse =
    await response.json();

  if (!result.success || !result.data?.profile) {
    throw new Error(
      result.message ||
      "Organizer profile not found",
    );
  }

  return result.data;
};
