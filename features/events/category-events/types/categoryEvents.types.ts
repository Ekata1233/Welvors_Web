
export type CategoryEventDurationType =
  | "SINGLE_DAY"
  | "MULTI_DAY";

export type CategoryWhenFilter =
  | "any"
  | "weekdays"
  | "weekend";

export type CategoryBudgetFilter =
  | "any"
  | "under_1000";

export type CategoryFilterKey =
  | "all"
  | "weekdays"
  | "weekend"
  | "under_1000";

export interface CategoryEventFilters {
  when: CategoryWhenFilter;
  budget: CategoryBudgetFilter;
}

export interface CategoryFilterOption {
  key: CategoryFilterKey;
  label: string;
  when: CategoryWhenFilter;
  budget: CategoryBudgetFilter;
}

export interface CategoryDetails {
  id: string;
  label: string;
  value: string;
  eventDurationType?: CategoryEventDurationType;
  imageUrl?: string | null;
  description?: string | null;
  icon?: string | null;
  sortOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryEventDate {
  eventDateId: string;
  startDateTime: string;
  startDay: string;
  endDateTime: string;
  timezone: string;
  isPrimary: boolean;
  isMoreDate: boolean;
}

export interface CategoryEventItem {
  eventId: string;
  eventDateId: string;

  title: string;

  eventDurationType: CategoryEventDurationType;
  tripType: "GROUP_TRIP" | "COUPLES_TRIP" | null;
  visibility: string;

  category: CategoryDetails;

  coverPhoto: string | null;

  isTrending: boolean;
  trendingAt: string | null;

  averageRating: number;
  totalReviews: number;
  totalLikes: number;
  isLiked: boolean;

  startDateTime: string;
  startDay: string;
  endDateTime: string;
  timezone: string;

  dates: CategoryEventDate[];

  venueName: string | null;
  fullAddress: string | null;
  distanceFromCity: string | null;
  landmark: string | null;

  priceType: string;
  startingPrice: number | null;

  totalCapacity: number | null;

  menCapacity: number | null;
  womenCapacity: number | null;
  otherCapacity: number | null;
  coupleCapacity: number | null;

  menEntryPrice: number | null;
  womenEntryPrice: number | null;
  otherEntryPrice: number | null;
  coupleEntryPrice: number | null;

  menDiscountPercentage: number | null;
  womenDiscountPercentage: number | null;
  otherDiscountPercentage: number | null;
  coupleDiscountPercentage: number | null;

  menDiscountedPrice: number | null;
  womenDiscountedPrice: number | null;
  otherDiscountedPrice: number | null;
  coupleDiscountedPrice: number | null;

  minAge: number | null;
  maxAge: number | null;
  groupSize: number | null;

  totalDays: number | null;
  dayNumber: number[];

  journeyThere: string | null;
  journeyBack: string | null;

  amenities: string[];

  pickupCity: string | null;
  pickupPoint: string | null;
  exactPickupSpot: string | null;

  destinationPlace: string | null;
  destinationArea: string | null;

  tripDays: unknown[];

  // Optional fields for future inventory integration
  remainingSeats?: number | null;
  waitlistEnabled?: boolean;
  waitlistCount?: number;
  isTicketBooked?: boolean;
  bookingId?: string | null;
}

export interface CategoryEventsPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface CategoryEventsData {
  isAuthenticated: boolean;
  packageType: string;
  visibility: string;
  type: string;
  eventDurationType: CategoryEventDurationType | null;

  filters: {
    search: string | null;
    categoryId: string | null;
    when: string;
    budget: string;
    sortBy: string;
    eventDurationType: CategoryEventDurationType | null;
  };

  resultCount: number;

  items: CategoryEventItem[];

  pagination: CategoryEventsPagination;
}

export interface CategoryEventsApiResponse {
  success: boolean;
  message: string;
  data: CategoryEventsData;
}

export interface GetCategoryEventsParams {
  categoryId: string;
  page?: number;
  limit?: number;
  when?: CategoryWhenFilter;
  budget?: CategoryBudgetFilter;
  signal?: AbortSignal;
}

export interface CategoryEventPrice {
  price: number | null;
  originalPrice: number | null;
  discountPercentage: number;
}
