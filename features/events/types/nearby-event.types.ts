export type NearbyEventApiItem = {
  eventId: string;
  eventDateId: string;

  title: string;

  eventDurationType: "SINGLE_DAY" | "MULTI_DAY";

  tripType: "GROUP_TRIP" | "COUPLES_TRIP" | null;

  visibility: string;

  category: {
    id: string;
    label: string;
    value: string;
    icon: string | null;
    imageUrl: string | null;
  } | null;

  coverPhoto: string | null;

  isTrending: boolean;
  trendingAt: string | null;

  averageRating: number;
  totalReviews: number;
  totalLikes: number;
  isLiked: boolean;

  startDateTime: string;
  endDateTime: string;
  startDay: string;
  timezone: string;

  venueName: string | null;
  fullAddress: string | null;
  distanceFromCity: string | null;
  landmark: string | null;

  priceType: string;
  totalCapacity: number;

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

  dates: {
    eventDateId: string;
    startDateTime: string;
    endDateTime: string;
    startDay: string;
    timezone: string;
    isPrimary: boolean;
    isMoreDate: boolean;
  }[];

  tripDays: {
    dayNumber: number;
    amenities: string[];
  }[];
};

export type NearbyEventsApiResponse = {
  success: boolean;
  message: string;

  data: {
    isAuthenticated: boolean;
    packageType: string;
    visibility: string;
    type: string;

    eventDurationType?: "SINGLE_DAY" | "MULTI_DAY" | null;

    items: NearbyEventApiItem[];

    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  };
};


