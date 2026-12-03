export type CheckoutTicketType =
  | "MEN"
  | "WOMEN"
  | "OTHER"
  | "COUPLE";

export type CheckoutPaymentMethod =
  | "UPI"
  | "WALLET"
  | "CARD";

export type CheckoutTicketOption = {
  type: CheckoutTicketType;

  title: string;

  icon: string;

  capacity: number;

  originalPrice: number;

  price: number;

  discountPercentage: number;

  guestsPerTicket: number;
};

export type CheckoutTicketQuantities = Record<
  CheckoutTicketType,
  number
>;

export type CheckoutSelectedTicket =
  CheckoutTicketOption & {
    quantity: number;

    subtotal: number;
  };

export type CheckoutPricingSummary = {
  tickets: CheckoutSelectedTicket[];

  totalTickets: number;

  totalGuests: number;

  originalTotal: number;

  discountAmount: number;

  subtotal: number;
};

// ======================================================
// CHECKOUT CALCULATION REQUEST
// ======================================================

export type CheckoutCalculateTicket = {
  ticketType: CheckoutTicketType;
  quantity: number;
};

export type CheckoutCalculateRequest = {
  eventDateId: string;
  tickets: CheckoutCalculateTicket[];
};

// ======================================================
// CHECKOUT CALCULATION RESPONSE
// ======================================================

// ======================================================
// CHECKOUT API TICKET BREAKDOWN
// ======================================================

export type CheckoutApiTicketBreakdown = {
  ticketType: CheckoutTicketType;

  quantity: number;
  guestCount: number;

  capacity: number;
  bookedTickets: number;
  availableTickets: number;

  discountPercentage: string;

  originalUnitPrice: string;
  unitPrice: string;

  originalAmount: string;
  discountAmount: string;
  amount: string;
};

// ======================================================
// CHECKOUT API CALCULATION DATA
// ======================================================

export type CheckoutCalculateData = {
  eventId: string;
  eventDateId: string;
  reactivationId: string | null;

  title: string;

  eventDurationType: string;
  tripType: string | null;
  priceType: string;

  startDateTime: string;
  endDateTime: string | null;
  timezone: string;

  currency: string;

  ticketCount: number;
  guestCount: number;
  maxTicketsPerPerson: number;

  ticketBreakdown: CheckoutApiTicketBreakdown[];

  originalTicketAmount: string;
  ticketAmount: string;
  discountAmount: string;

  platformFee: string;

  subtotal: string;

  gstPercentage: string;
  gstAmount: string;

  totalBeforeCoupon: string;

  couponCode: string | null;
  couponDiscount: string;

  totalSavings: string;

  totalAmount: string;
};

// ======================================================
// CHECKOUT CALCULATION RESPONSE
// ======================================================

export type CheckoutCalculateResponse = {
  success: boolean;
  message: string;
  data: CheckoutCalculateData;
};




// ======================================================
// CREATE EVENT PAYMENT ORDER REQUEST
// ======================================================

export type CreateEventPaymentOrderRequest = {
  purpose: "EVENT_BOOKING";

  eventId: string;

  eventDateId: string;

  tickets: {
    ticketType: CheckoutTicketType;
    quantity: number;
  }[];
};

// ======================================================
// CREATE PAYMENT ORDER RESPONSE
// ======================================================

export type CreateEventPaymentOrderData = {
  paymentId: string;

  razorpayOrderId: string;

  razorpayKeyId: string;

  amount: number;

  amountInRupees: string;

  currency: string;

  bookingId: string;

  eventBookingDetails?: {
    bookingId: string;
    bookingNumber: string;
  };
};

export type CreateEventPaymentOrderResponse = {
  success: boolean;
  message: string;
  data: CreateEventPaymentOrderData;
};

// ======================================================
// RAZORPAY PAYMENT VERIFICATION
// ======================================================

export type VerifyEventPaymentRequest = {
  razorpay_payment_id: string;

  razorpay_order_id: string;

  razorpay_signature: string;
};

export type VerifyEventPaymentResponse = {
  success: boolean;

  message: string;

  data?: unknown;
};

// ======================================================
// RAZORPAY PAYMENT FAILURE
// ======================================================

export type RazorpayPaymentFailure = {
  error: {
    code: string;
    description: string;
    source?: string;
    step?: string;
    reason?: string;

    metadata?: {
      order_id?: string;
      payment_id?: string;
    };
  };
};

// ======================================================
// RAZORPAY CHECKOUT OPTIONS
// ======================================================

export type RazorpayCheckoutOptions = {
  key: string;

  amount: number;

  currency: string;

  name: string;

  description: string;

  order_id: string;

  handler: (
    response: VerifyEventPaymentRequest,
  ) => void | Promise<void>;

  theme?: {
    color: string;
  };

  modal?: {
    ondismiss?: () => void;

    confirm_close?: boolean;

    escape?: boolean;

    backdropclose?: boolean;
  };

  retry?: {
    enabled: boolean;
  };

  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
};

// ======================================================
// RAZORPAY INSTANCE
// ======================================================

export type RazorpayInstance = {
  open: () => void;

  close: () => void;

  on: (
    event: "payment.failed",
    callback: (
      response: RazorpayPaymentFailure,
    ) => void,
  ) => void;
};

export type RazorpayConstructor = new (
  options: RazorpayCheckoutOptions,
) => RazorpayInstance;
