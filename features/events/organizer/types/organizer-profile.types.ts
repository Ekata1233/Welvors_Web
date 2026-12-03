
export type OrganizerCategory = {
  id: string;
  label: string;
  value: string;
  icon: string | null;
};

// ======================================================
// ORGANIZER PROFILE
// ======================================================

export type OrganizerProfile = {
  businessId: string;
  name: string;
  logoUrl: string | null;
  coverPhotoUrl: string | null;

  tagline: string | null;
  description: string | null;

  isVerified: boolean;
  hostingSince: string | null;

  baseCity: string | null;
  hostingCities: string[];

  categories: OrganizerCategory[];

  instagramUrl: string | null;
  website: string | null;
};

// ======================================================
// ORGANIZER ACTIONS
// ======================================================

export type OrganizerActions = {
  isAuthenticated: boolean;
  isFollowing: boolean;
  canFollow: boolean;
  canMessage: boolean;
  requiresLogin: boolean;
};

// ======================================================
// ORGANIZER STATISTICS
// ======================================================

export type OrganizerStatisticsData = {
  totalTrips: number | null;
  averageRating: number | null;
  totalReviews: number | null;
  totalTravellers: number | null;
  yearsOnWelvors: number | null;
};

// ======================================================
// ORGANIZER VERIFICATION
// ======================================================

export type OrganizerVerification = {
  type: string;
  icon: string | null;
  title: string;
  description: string | null;
  isVerified: boolean;
};

// ======================================================
// TRIP DURATION
// ======================================================

export type OrganizerTripDuration = {
  totalDays: number | null;
  totalNights: number | null;
  label: string | null;
};

// ======================================================
// TRIP JOURNEY
// ======================================================

export type OrganizerTripJourney = {
  pickupCity: string | null;
  pickupPoint: string | null;

  destination: string | null;
  destinationArea: string | null;

  dropCity: string | null;
  dropPoint: string | null;

  travelBy: string | null;

  journeyThere: string | null;
  journeyBack: string | null;
};

// ======================================================
// TRIP PRICING
// ======================================================

export type OrganizerTripPricing = {
  currency: string;
  priceType: string;
  ticketType: string;

  originalPrice: number | null;
  discountedPrice: number | null;
  discountPercentage: number | null;

  priceLabel: string | null;
};

// ======================================================
// TRIP AVAILABILITY
// ======================================================

export type OrganizerTripAvailability = {
  totalCapacity: number | null;
  bookedTickets: number | null;
  bookedGuests: number | null;
  reservedGuests: number | null;
  availableSpots: number | null;

  isSoldOut: boolean;
  isBookingOpen: boolean;
  waitlistEnabled: boolean;

  badge: string | null;
};

// ======================================================
// UPCOMING EVENT / TRIP
// ======================================================

export type OrganizerUpcomingTrip = {
  eventId: string;
  eventDateId: string;

  title: string;
  tagline: string | null;
  imageUrl: string | null;

  eventDurationType: "SINGLE_DAY" | "MULTI_DAY";

  tripType: string | null;

  isTrending: boolean;

  startDateTime: string;
  endDateTime: string;
  timezone: string;

  isPrimary: boolean;
  isMoreDate: boolean;

  duration: OrganizerTripDuration | null;
  journey: OrganizerTripJourney | null;

  included: string[];

  pricing: OrganizerTripPricing | null;

  availability: OrganizerTripAvailability | null;
};

// ======================================================
// ORGANIZER TEAM
// ======================================================

export type OrganizerTeamMember = {
  id: string;
  fullName: string;
  photoUrl: string | null;

  languages: string[];

  designation: string | null;
  joinedAt: string | null;
};

// ======================================================
// PAST TRIP PHOTO
// ======================================================

export type OrganizerPastTripPhoto = {
  id: string;
  eventId: string;
  eventTitle: string;

  imageUrl: string | null;

  photoType: string;
  sortOrder: number;
};

// ======================================================
// ORGANIZER REVIEW USER
// ======================================================

export type OrganizerReviewUser = {
  id: string;
  name: string | null;
  photoUrl: string | null;
};

// ======================================================
// ORGANIZER REVIEW
// ======================================================

export type OrganizerReview = {
  id: string;

  eventId: string;
  eventDateId: string;
  eventTitle: string;

  user: OrganizerReviewUser | null;

  rating: number;
  comment: string | null;

  photos: string[];

  isVerifiedGuest: boolean;
  isAnonymous: boolean;

  reply: string | null;
  repliedAt: string | null;

  createdAt: string;
};

// ======================================================
// OPTIONAL CONTACT INFORMATION
// ======================================================

export type OrganizerContactData = {
  phoneNumber?: string | null;
  email?: string | null;
  workingHours?: string | null;
  emailResponseTime?: string | null;
  cancellationPolicy?: string | null;
};

// ======================================================
// COMPLETE ORGANIZER PROFILE DATA
// ======================================================

export type OrganizerProfileData = {
  profile: OrganizerProfile;

  actions: OrganizerActions | null;

  statistics: OrganizerStatisticsData | null;

  verifications: OrganizerVerification[] | null;

  upcomingTrips: OrganizerUpcomingTrip[] | null;

  team: OrganizerTeamMember[] | null;

  pastTripPhotos: OrganizerPastTripPhoto[] | null;

  reviews: OrganizerReview[] | null;

  contact?: OrganizerContactData | null;
};

// ======================================================
// API RESPONSE
// ======================================================

export type OrganizerProfileApiResponse = {
  success: boolean;
  message: string;
  data: OrganizerProfileData;
};
