export interface BookingEventPhoto {
  id: string;
  photoUrl: string;
  sortOrder: number;
}

export interface BookingEventVenue {
  venueName: string | null;
  fullAddress: string | null;
  venueType: string | null;
  exactMeetingPoint: string | null;
  googleMapsLink: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface BookingTripDetails {
  pickupCity?: string | null;
  pickupPoint?: string | null;
  exactPickupSpot?: string | null;
  destinationPlace?: string | null;
  destinationArea?: string | null;
  totalDays?: number | null;
}

export interface BookingEvent {
  id: string;
  title: string;
  tagline: string | null;

  eventDurationType: "SINGLE_DAY" | "MULTI_DAY";

  tripType: "GROUP_TRIP" | "COUPLES_TRIP" | null;

  priceType: string;
  status: string;

  heroImage: string | null;
  photos: BookingEventPhoto[];

  eventDate: string | null;
  startTime: string | null;
  endTime: string | null;

  startDateTime: string | null;
  endDateTime: string | null;
  gateOpensAt: string | null;

  timezone: string | null;
  eventDateStatus: string;

  venueName: string | null;
  fullAddress: string | null;
  city: string | null;

  latitude: number | null;
  longitude: number | null;

  googleMapsLink: string | null;

  venue: BookingEventVenue | null;
  tripDetails: BookingTripDetails | null;

  cancellationPolicy: string | null;
  cancellationDescription: string | null;
  refundPolicy: string | null;
  reschedulingPolicy: string | null;
}

export interface BookingTicket {
  id: string;
  bookingId: string;
  ticketId: string;

  ticketType: "MEN" | "WOMEN" | "OTHER" | "COUPLE";

  basePrice: number;
  discountAmount: number;
  ticketAmount: number;
  platformFee: number;
  gstAmount: number;
  totalAmount: number;

  currency: string;
  guestCount: number;
  status: string;

  qrCodeUrl: string | null;

  issuedAt: string | null;
  checkedInAt: string | null;
  checkedOutAt: string | null;
  cancelledAt: string | null;

  cancellationReason: string | null;
  refundedAmount: number;

  guests: unknown[];

  createdAt: string;
  updatedAt: string;
}

export interface BookingRefund {
  eligible: boolean | null;
  status: string;
  amount: number;
  reason: string | null;
  referenceId: string | null;
  requestedAt: string | null;
  refundedAt: string | null;
}

export interface BookingCancellation {
  reason: string | null;
  comment: string | null;
  cancelledAt: string | null;
}

export interface EventBooking {
  id: string;
  bookingId: string;
  bookingNumber: string;

  eventId: string;
  eventDateId: string;
  reactivationId: string | null;

  bookingSource: string;

  status: string;
  paymentStatus: string;
  refundStatus: string;
  displayStatus: string;

  canCancel: boolean;

  ticketCount: number;
  guestCount: number;

  ticketAmount: number;
  discountAmount: number;
  platformFee: number;
  gstAmount: number;

  couponCode: string | null;

  totalAmount: number;
  paidAmount: number;
  currency: string;

  createdAt: string;
  confirmedAt: string | null;
  completedAt: string | null;
  expiresAt: string | null;
  cancelledAt: string | null;
  expiredAt: string | null;

  event: BookingEvent;
  tickets: BookingTicket[];

  refund: BookingRefund | null;
  cancellation: BookingCancellation | null;
}

export interface BookingPayment {
  id: string;
  transactionId: string | null;
  razorpayPaymentId: string | null;
  orderId: string | null;
  razorpayOrderId: string | null;

  paidVia: string | null;
  paidAt: string | null;

  amount: number;
  currency: string;

  status: string;
  gatewayPaymentStatus: string | null;
}

export interface BookingSummaryData {
  booking: EventBooking;
  payment: BookingPayment | null;
  event: BookingEvent;
}

export interface BookingSummaryApiResponse {
  success: boolean;
  message: string;
  data: BookingSummaryData;
}