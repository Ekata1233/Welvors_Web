import type { EventPricing } from "../utils/preferredPricing";

export type EventFilters = {
  when: string;
  budget: string;
  type: string;
  sortBy: string;
};

export type EventCategory = {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
};
export interface EventCategoryApi {
  id: string;
  name?: string;
  label?: string;
  value?: string;
  description?: string | null;
  icon?: string | null;
  eventDurationType?: "SINGLE_DAY" | "MULTI_DAY";
  imageUrl?: string | null;
  isActive?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface EventCategoryPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface EventCategoryApiResponse {
  success: boolean;
  message?: string;
  data:
    | EventCategoryApi[]
    | {
        items?: EventCategoryApi[];
        categories?: EventCategoryApi[];
        pagination?: EventCategoryPagination;
      };
  pagination?: EventCategoryPagination;
}

export interface TrendingEvent {
  id: string;
  eventDateId: string | null;
  title: string;
  image: string;
  date: string;
  time: string;
  duration: string;
  location: string;
  category: string;
  categoryId: string | null;
  ticketPricing: EventPricing;
  spotsLeft: number | null;
  availabilityLabel?: string;
  isFavourite?: boolean;
}
export interface TrendingEventApiCategory {
  id: string;
  label: string;
  value: string;
  icon: string | null;
}

export interface TrendingEventApiDate {
  eventDateId: string;
  startDateTime: string;
  startDay: string;
  endDateTime: string;
  timezone: string;
  isPrimary: boolean;
  isMoreDate: boolean;
}

export interface TrendingEventApiItem {
  eventId: string;
  title: string;

  eventDurationType: "SINGLE_DAY" | "MULTI_DAY";

  tripType: "GROUP_TRIP" | "COUPLES_TRIP" | null;

  visibility: string;

  category: TrendingEventApiCategory | null;

  coverPhoto: string | null;

  eventDateId: string | null;

  startDateTime: string | null;
  startDay: string | null;
  endDateTime: string | null;
  timezone: string | null;

  dates: TrendingEventApiDate[];

  venueName: string | null;
  fullAddress: string | null;

  priceType: string;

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

  pickupCity: string | null;
  pickupPoint: string | null;
  exactPickupSpot: string | null;

  destinationPlace: string | null;
  destinationArea: string | null;

  // Optional fields for future backend support
  spotsLeft?: number | null;
  isFavourite?: boolean;
}

export interface TrendingEventPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface TrendingEventsApiResponse {
  success: boolean;
  message: string;

  data: {
    isAuthenticated: boolean;
    packageType: string;
    visibility: string;

    items: TrendingEventApiItem[];

    pagination: TrendingEventPagination;
  };
}



export type Getaway = {
  id: string;
  title: string;
  image: string;
  date: string;
  duration: string;
  durationIcon?: string;
  route: string[];
  pickupDetails: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
spotsLeft: number | null;
  includes: string[];
  isFavourite?: boolean;
  
};

export type NearbyEvent = {
  id: string;
  title: string;
  image: string;
  badge: string;
  badgeType: "verified" | "urgent";
  date: string;
  time: string;
  duration: string;
  venue: string;
  distance: number;
  transportDetails: string;
  guestDetails: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  isFavourite?: boolean;
};

export type EventTripPlaceApi = {
  id: string;
  tripDetailsId: string;

  icon: string | null;
  name: string;
  when: string | null;

  whySpecial: string | string[] | null;

  tags: string[];

  photoUrl: string | null;

  sortOrder: number;

  createdAt: string;
  updatedAt: string;
};