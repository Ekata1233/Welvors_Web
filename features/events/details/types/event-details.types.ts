
// ======================================================
// COMMON API TYPES
// ======================================================

import { EventTripItineraryFields } from "./event-trip-itinerary.types";

export type EventDurationType =
  | "SINGLE_DAY"
  | "MULTI_DAY";

export type EventTripType =
  | "GROUP_TRIP"
  | "COUPLES_TRIP";

export type EventPhotoType =
  | "EVENT"
  | "HIGHLIGHT";

export type EventPriceType =
  | "PER_PERSON"
  | "PER_COUPLE";

export type EventPackageType =
  | "FREE"
  | "PREMIUM"
  | "VIP"
  | "VIP_ELITE";

export type ApiDecimal = string | number | null;

// ======================================================
// EVENT CATEGORY
// ======================================================

export type EventDetailsApiCategory = {
  id: string;
  label: string;
  value: string;
  icon: string | null;
  eventDurationType: EventDurationType;
  sortOrder: number;
  isActive: boolean;
};

// ======================================================
// EVENT PHOTOS
// ======================================================

export type EventDetailsApiPhoto = {
  id: string;
  eventId: string;
  photoUrl: string;
  fileId?: string | null;
  photoType: EventPhotoType;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

// ======================================================
// EVENT DATES
// ======================================================

export type EventDetailsApiDate = {
  id: string;
  eventId: string;

  startDateTime: string;
  endDateTime: string | null;
  gateOpensAt: string | null;

  timezone: string;

  status: string;

  isPrimary: boolean;
  isMoreDate: boolean;

  reactivationId: string | null;
};

// ======================================================
// EVENT VENUE
// ======================================================
// ======================================================
// EVENT WHY JOIN SECTION UI DATA
// ======================================================

export type EventWhyJoinBenefit = {
  id: string;

  icon: string;

  title: string;
};

export type EventWhyJoinVenue = {
  venueName: string;

  fullAddress: string;

  photoUrl: string | null;

  about: string;

  time: string;

  tags: string[];
};

export type EventWhyJoinData = {
  benefits: EventWhyJoinBenefit[];

  venue: EventWhyJoinVenue | null;
};
export type EventDetailsApiVenue = {
  id: string;

  venueName: string | null;
  fullAddress: string | null;
  venueType: string | null;
  venueCapacity: number | null;

  whySpecial: string[];
  tags: string[];

  photoUrl: string | null;

  exactMeetingPoint: string | null;
  distanceFromCity: string | null;
  landmark: string | null;
  parking: string | null;
  publicTransport: string | null;

  googleMapsLink: string | null;

  latitude: number | null;
  longitude: number | null;
};

// ======================================================
// EVENT EXPERIENCE
// ======================================================

export type EventDetailsApiExperience = {
  id: string;

  icon: string | null;
  time: string | null;

  title: string | null;
  description: string | null;

  photoUrl: string | null;

  tags: string[];

  location: string | null;

  sortOrder: number;
};

// ======================================================
// EVENT HOST
// ======================================================

export type EventDetailsApiHost = {
  id: string;

  fullName?: string | null;

  totalEvents?: number | null;

  averageRating?: ApiDecimal;
};

export type EventDetailsApiOrganizer = {
  businessId: string;

  legalName: string | null;

  brandName: string | null;

  logoUrl: string | null;

  isVerifiedOrganizer: boolean;

  totalEvents: number | null;

  averageRating?: ApiDecimal;
};
// ======================================================
// EVENT FAQ
// ======================================================

export type EventDetailsApiFAQ = {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
};

// ======================================================
// MULTI DAY TRIP
// ======================================================

export type EventDetailsApiTripStay = {
  amenities: string[];
};

export type EventDetailsApiTripDay = {
  dayNumber: number;
  stay: EventDetailsApiTripStay | null;
};

export type EventDetailsApiTripDetails =

  EventTripItineraryFields & {

     id: string;
    eventId: string;

   
  totalDays: number | null;

  journeyThere: string | null;
  journeyBack: string | null;

  pickupCity: string | null;
  pickupPoint: string | null;
  exactPickupSpot: string | null;

  destinationPlace: string | null;
  destinationArea: string | null;

  stays: EventDetailsApiTripStay[];
  days: EventDetailsApiTripDay[];
  places?: EventTripPlaceApi[];
   createdAt?: string;
    updatedAt?: string;
};

// ======================================================
// COMPLETE EVENT DETAILS API DATA
// ======================================================

export type EventDetailsApi = {
  // BASIC DETAILS

  id: string;

  businessDetailsId: string | null;

  eventDurationType: EventDurationType | null;

  tripType: EventTripType | null;

  categoryId: string | null;

  title: string | null;
  tagline: string | null;
  about: string | null;

  visibility: string | null;

  highlightsCaption: string | null;
  experienceSubtitle: string | null;

  // CATEGORY

  category: EventDetailsApiCategory | null;

  // PHOTOS

  photos: EventDetailsApiPhoto[];

  coverPhoto: string | null;

  // DATES

  dates: EventDetailsApiDate[];

  eventDateId: string | null;

  startDateTime: string | null;
  endDateTime: string | null;

  startDay: string | null;
  timezone: string | null;

  // VENUE

  venue: EventDetailsApiVenue | null;

  // EXPERIENCE

  experience: EventDetailsApiExperience[];
relatedEventsCount?: number;
relatedEvents?: EventRelatedEvent[] | null; 
 // PRICE TYPE

  priceType: EventPriceType;

  currency: string;

  // CAPACITY

  totalCapacity: number | null;

  menCapacity: number | null;
  womenCapacity: number | null;
  otherCapacity: number | null;
  coupleCapacity: number | null;

  // ORIGINAL PRICES

  menEntryPrice: ApiDecimal;
  womenEntryPrice: ApiDecimal;
  otherEntryPrice: ApiDecimal;
  coupleEntryPrice: ApiDecimal;

  // DISCOUNT PERCENTAGES

  menDiscountPercentage: ApiDecimal;
  womenDiscountPercentage: ApiDecimal;
  otherDiscountPercentage: ApiDecimal;
  coupleDiscountPercentage: ApiDecimal;

  // DISCOUNTED PRICES

  menDiscountedPrice: ApiDecimal;
  womenDiscountedPrice: ApiDecimal;
  otherDiscountedPrice: ApiDecimal;
  coupleDiscountedPrice: ApiDecimal;

  maxTicketsPerPerson: number;

  waitlistEnabled: boolean;

  // CROWD

  crowdMix: string | null;

  minAge: number | null;
  maxAge: number | null;
  groupSize: number | null;

  intent: string | null;

  // INCLUSIONS

  included: string[];
  notIncluded: string[];

  // BEFORE YOU GO

  whatToBring: string[];
  dressCode: string | null;

  // GROUP CHAT

  groupChatTitle: string | null;
  groupChatDescription: string | null;
  groupChatOpensAt: string | null;

  // REMINDERS

  reminderTitle: string | null;
  reminderDescription: string | null;
  reminderTimes: string[];

  // HOST
// ================= HOST =================

hostId: string | null;

host: EventDetailsApiHost | null;

hostPhotoUrl: string | null;

hostTitle: string | null;

hostSpeciality: string | null;

hostLanguages: string[];

hostMessage: string | null;

// ================= ORGANIZER =================

organizer?: EventDetailsApiOrganizer | null;

  // AFTER EVENT
afterEventLine: string[];

  // POLICIES

  cancellationPolicy: string | null;
  cancellationDescription: string | null;
  refundPolicy: string | null;
  reschedulingPolicy: string | null;

  // SAFETY

  rules: string[];
  safetyOptions: string[];

  // MULTI DAY TRIP

  tripDetails: EventDetailsApiTripDetails | null;

  // FAQS

  faqs: EventDetailsApiFAQ[];

  // REVIEWS
ratingAndReviews?: EventRatingAndReviews | null;
  averageRating: ApiDecimal;
  totalReviews: number;
 bookingSummary?: EventBookingSummary | null;
  whosJoining?: EventWhosJoining | null;
  // STATUS

  status: string;
  publishedAt: string | null;
isTicketBooked: boolean;
bookingId: string | null;
  // AUTHENTICATION

  isAuthenticated: boolean;
  packageType: EventPackageType;

  // OPTIONAL FUTURE API FIELD

  isFavourite?: boolean;
};

// ======================================================
// API RESPONSE
// ======================================================

export type EventDetailsApiResponse = {
  success: boolean;
  message: string;
  data: EventDetailsApi;
};

// ======================================================
// COMMON COMPONENT PROPS
// ======================================================

export type EventSectionProps = {
  event: EventDetailsApi;
};

// ======================================================
// HERO COMPONENT DATA
// ======================================================

export type EventHeroData = {
  id: string;
  title: string;
  category: string;
   categoryIcon: string;
  description: string;
  images: string[];
  isFavourite: boolean;
};

// ======================================================
// EXISTING EVENT DETAILS UI TYPE
// ======================================================

export type EventDetails = {
  id: string;
  title: string;
  category: string;
  description: string;
  images: string[];
  price: number;
  currency: string;
  isFavourite: boolean;
  date: string;
  time: string;
  duration: string;
  venue: string;
  city: string;
  totalGoing: number;
  seatsLeft: number;
  womenSeatsLeft: number;
  menSeatsLeft: number;
};

// ======================================================
// EVENT PARTICIPANTS
// ======================================================

export type EventParticipant = {
  id: string;
  name: string;
  profilePhoto: string | null;
  isVerified: boolean;
  isHidden: boolean;
};

export type EventSeatAvailability = {
  gender: "MEN" | "WOMEN";
  totalSeats: number;
  bookedSeats: number;
  waitlistCount: number;
};

// ======================================================
// EVENT HOST UI
// ======================================================

export type EventHostDetails = {
  id: string;
  fullName: string;
  profilePhoto: string | null;
  designation: string;
  hostedEvents: number;
  rating: number;
  languages: string[];
};

// ======================================================
// EVENT ORGANIZER
// ======================================================

export type EventOrganizerDetails = {
  id: string;
  name: string;
  logo: string | null;
  isVerified: boolean;
  totalEvents: number;
  rating: number;
};

// ======================================================
// EVENT LOCATION
// ======================================================

export type EventLocationInfo = {
  icon: string;
  title: string;
  description: string;
};

export type EventLocationDetails = {
  venueName: string;
  address: string;
  mapImage: string;
  travelDuration: string;
  latitude: number;
  longitude: number;
  information: EventLocationInfo[];
};

// ======================================================
// EVENT PREPARATION
// ======================================================

export type EventPreparationItem = {
  id: number;
  icon: string;
  title: string;
  description: string;
  background: string;
};

// ======================================================
// EVENT CALENDAR
// ======================================================

export type EventCalendarDetails = {
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
};

// ======================================================
// EVENT HIGHLIGHTS
// ======================================================

export type EventHighlightPhoto = {
  id: string;
  imageUrl: string;
  alt: string;
};

// ======================================================
// EVENT SAFETY
// ======================================================

export type EventSafetyItem = {
  id: number;
  icon: string;
  title: string;
  description: string;
  background: string;
};

export type EventSafetyAction =
  | "SOS"
  | "SHARE_LOCATION"
  | "REPORT"
  | "SUPPORT";

// ======================================================
// EVENT REVIEWS
// ======================================================

export type EventReview = {
  id: string;
  name: string;
  profilePhoto: string;
  eventPhoto: string;
  rating: number;
  review: string;
};

export type EventRatingDistribution = {
  stars: number;
  count: number;
  percentage: number;
};

export type EventRatingSummary = {
  averageRating: number;
  totalReviews: number;
  distribution: EventRatingDistribution[];
};

// ======================================================
// EVENT FAQ UI
// ======================================================

export type EventFAQItem = {
  id: string;
  question: string;
  answer: string;
};

// ======================================================
// EVENT POLICY
// ======================================================

export type EventPolicyItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

// ======================================================
// RECOMMENDED EVENTS
// ======================================================

export type RecommendedEvent = {
  id: string;
  title: string;
  imageUrl: string;
  date: string;
  location: string;
  price: number;
};

// ======================================================
// EVENT EXPERIENCE UI DATA
// ======================================================

export type EventExperienceStep = {
  id: string;

  stepNumber: number;

  icon: string | null;

  image: string | null;

  time: string;

  title: string;

  description: string;

  tags: string[];

  location: string;

  sortOrder: number;
};

export type EventExperienceData = {
  subtitle: string;

  steps: EventExperienceStep[];
};

// ======================================================
// EVENT INCLUSIONS UI DATA
// ======================================================

export type EventInclusionItem = {
  id: string;

  icon: string;

  title: string;

  background: string;
};

export type EventInclusionsData = {
  included: EventInclusionItem[];

  notIncluded: string[];
};

// ======================================================
// EVENT HOST UI DATA
// ======================================================

export type EventHostProfileData = {
  id: string | null;

  fullName: string;

  profilePhoto: string | null;

  designation: string;

  speciality: string;

  hostedEvents: number | null;

  rating: number | null;

  languages: string[];

  message: string;
};

// ======================================================
// EVENT ORGANIZER UI DATA
// ======================================================

export type EventOrganizerProfileData = {
  id: string;

  name: string;

  logo: string | null;

  isVerified: boolean;

  totalEvents: number | null;

  rating: number | null;
};

// ======================================================
// COMPLETE EVENT HOST SECTION DATA
// ======================================================

export type EventHostSectionData = {
  host: EventHostProfileData | null;

  organizer: EventOrganizerProfileData | null;
};

// ======================================================
// EVENT MEETING POINT UI DATA
// ======================================================

export type EventMeetingPointData = {
  venueName: string;

  address: string;

  photoUrl: string | null;

  distanceFromCity: string;

  directionsUrl: string | null;

  information: EventLocationInfo[];
};

// ======================================================
// EVENT BEFORE YOU GO UI DATA
// ======================================================

export type EventBeforeYouGoItem = {
  id: string;

  icon: string;

  title: string;

  description: string;

  background: string;

  additionalLines: string[];
};

export type EventBeforeYouGoData = {
  subtitle: string;

  items: EventBeforeYouGoItem[];

  calendarUrl: string | null;
};

// ======================================================
// EVENT HIGHLIGHTS UI DATA
// ======================================================

export type EventHighlightsData = {
  caption: string;

  photos: EventHighlightPhoto[];
};

// ======================================================
// EVENT SAFETY SECTION UI DATA
// ======================================================

export type EventSafetyOptionItem = {
  id: string;

  title: string;
};

export type EventSafetySectionData = {
  items: EventSafetyOptionItem[];

  totalMeasures: number;
};

// ======================================================
// EVENT FAQS AND POLICIES SECTION DATA
// ======================================================

export type EventFAQsSectionData = {
  faqs: EventFAQItem[];

  policies: EventPolicyItem[];
};

// ======================================================
// EVENT AFTER EXPERIENCE SECTION
// ======================================================

export type EventAfterExperienceStep = {
  id: number;

  icon: string;

  title: string;
};

export type EventAfterExperienceData = {
  steps: EventAfterExperienceStep[];

  totalSteps: number;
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


// ======================================================
// EVENT BOOKING SUMMARY TYPES
// ======================================================

export type EventBookingTicketType =
  | "MEN"
  | "WOMEN"
  | "OTHER"
  | "COUPLE";

// ======================================================
// TICKET AVAILABILITY
// ======================================================

export type EventTicketAvailability = {
  ticketType: EventBookingTicketType;

  label: string;
  icon: string;

  isAllowed: boolean;
  guestsPerTicket: number;

  capacity: number;
  seatCapacity: number;

  bookedTickets: number;
  bookedSeats: number;

  reservedTickets: number;

  remainingTickets: number;
  remainingSeats: number;

  availableTickets: number;
  availableSeats: number;

  waitlistCount: number;
  waitlistQuantity: number;

  isWaitlistEnabled: boolean;
  canJoinWaitlist: boolean;

  status: string;

  displayLabel: string;
  availabilityLabel: string;
};

// ======================================================
// BOOKING SUMMARY
// ======================================================

export type EventBookingSummary = {
  eventDateId: string;

  startDateTime: string;
  endDateTime: string;
  timezone: string;

  priceType: string;
  crowdMix: string | null;

  isBookingOpen: boolean;

  totalBookings: number;
  totalBookedUsers: number;
  totalBookedTickets: number;
  totalBookedSeats: number;
  totalReservedSeats: number;

  totalCapacity: number;
  totalRemainingSeats: number;
  totalAvailableSeats: number;
  totalWaitlistCount: number;

  occupancyPercentage: number;

  allowedTicketTypes: EventBookingTicketType[];

  ticketAvailability: EventTicketAvailability[];

  waitlistEnabled: boolean;

  balanceNote: string | null;
};

// ======================================================
// WHO'S JOINING USER
// ======================================================

export type EventJoiningUser = {
  userId: string;
  fullName: string | null;
  photoUrl: string | null;
  isGovernmentIdVerified: boolean;
};

// ======================================================
// WHO'S JOINING SUMMARY
// ======================================================

export type EventWhosJoining = {
  totalBookedUsers: number;
  users: EventJoiningUser[];
};

// ======================================================
// RELATED EVENTS
// ======================================================

export type EventRelatedEvent = {
  id: string;
  eventDateId: string;

  title: string;
  photoUrl: string | null;

  totalCapacity: number | null;

  status: string;
  eventDateStatus: string;

  startDateTime: string;
  endDateTime: string;

  date: string;
  day: string;

  startTime: string;
  endTime: string;
};

// ======================================================
// EVENT REVIEW USER
// ======================================================

export type EventReviewUser = {
  id: string;
  fullName: string | null;
  photoUrl: string | null;
};

// ======================================================
// EVENT REVIEW
// ======================================================

export type EventReviewApi = {
  id: string;
  userId: string;

  user: EventReviewUser | null;

  rating: number;

  title: string | null;

  review: string | null;

  photos: string[] | null;
};

// ======================================================
// EVENT RATING AND REVIEWS
// ======================================================

export type EventRatingAndReviews = {
  averageRating: number;
  totalReviews: number;
  reviews: EventReviewApi[];
};

