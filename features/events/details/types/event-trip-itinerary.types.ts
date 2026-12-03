// ======================================================
// TRIP STOP
// ======================================================

export type EventTripStopApi = {
  id: string;
  tripDayId: string;

  title: string;
  description: string | null;
  timeLabel: string | null;

  icon: string | null;
  location: string | null;
  tag: string | null;

  photoUrl: string | null;

  sortOrder: number;

  createdAt?: string;
  updatedAt?: string;
};

// ======================================================
// TRIP GAME
// ======================================================

export type EventTripGameApi = {
  id: string;
  tripDayId: string;

  icon: string | null;
  name: string;

  howItPlays: string | null;
  whyItWorks: string | null;

  sortOrder: number;

  createdAt?: string;
  updatedAt?: string;
};

// ======================================================
// TRIP STAY
// ======================================================

export type EventTripStayApi = {
  id: string;
  tripDetailsId: string;

  stayName: string;
  area: string | null;
  tagline: string | null;

  photos: string[];
  amenities: string[];

  checkIn: string | null;
  checkOut: string | null;

  createdAt?: string;
  updatedAt?: string;
};

// ======================================================
// TRIP DAY
// ======================================================

export type EventTripDayApi = {
  id: string;
  tripDetailsId: string;

  dayNumber: number;
  headline: string;

  photoUrl: string | null;
  highlightPhotos: string[];

  mealsIncluded: string[];

  level: string | null;
  nightType: string | null;

  stayId: string | null;

  stops: EventTripStopApi[];
  games: EventTripGameApi[];

  stay: EventTripStayApi | null;

  createdAt?: string;
  updatedAt?: string;
};

// ======================================================
// TRIP ITINERARY DETAILS
// ======================================================

export type EventTripItineraryFields = {
  totalDays: number;

  travelBy: string | null;

  pickupCity: string | null;
  pickupPoint: string | null;
  exactPickupSpot: string | null;
  pickupMapsLink: string | null;

  pickupLatitude: number | null;
  pickupLongitude: number | null;

  destinationPlace: string | null;
  destinationArea: string | null;
  destinationIcon: string | null;

  journeyThere: string | null;
  journeyBack: string | null;

  dropCity: string | null;
  dropPoint: string | null;

  roomSharing: string | null;

  stayTile: string | null;
  mealsTile: string | null;

  vehicle: string | null;
  vehiclePhotos: string[];

  days: EventTripDayApi[];

  stays: EventTripStayApi[];
};