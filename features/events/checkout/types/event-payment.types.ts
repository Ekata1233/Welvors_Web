
import type {
  CheckoutTicketType,
} from "./event-checkout.types";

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
