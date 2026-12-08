"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import axios from "axios";
import { useRouter } from "next/navigation";

import {
  LockKeyhole,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import CheckoutEventSummary from "./CheckoutEventSummary";
import CheckoutTicketSelector from "./CheckoutTicketSelector";
import CheckoutPriceSummary from "./CheckoutPriceSummary";

import type {
  EventSectionProps,
} from "../../details/types/event-details.types";

import type {
  CheckoutTicketType,
  CheckoutTicketQuantities,
  CheckoutCalculateRequest,
  CheckoutCalculateResponse,
} from "../types/event-checkout.types";

import type {
  CreateEventPaymentOrderRequest,
  VerifyEventPaymentRequest,
  RazorpayCheckoutOptions,
} from "../types/event-payment.types";

import {
  mapCheckoutTicketOptions,
  mapCheckoutPricingSummary,
} from "../utils/event-checkout.mapper";

import {
  calculateEventCheckout,
} from "../services/event-checkout.service";

import {
  createEventPaymentOrder,
  verifyEventPayment,
} from "../services/event-payment.service";

import {
  loadRazorpay,
} from "../utils/razorpay.utils";

// ======================================================
// INITIAL TICKET QUANTITIES
// ======================================================

const INITIAL_QUANTITIES: CheckoutTicketQuantities = {
  MEN: 0,
  WOMEN: 0,
  OTHER: 0,
  COUPLE: 0,
};

// ======================================================
// PAYMENT STATUS
// ======================================================

type PaymentStatus =
  | "IDLE"
  | "CREATING_ORDER"
  | "CHECKOUT_OPEN"
  | "VERIFYING"
  | "VERIFICATION_PENDING"
  | "VERIFIED"
  | "FAILED"
  | "CANCELLED";

// ======================================================
// EVENT CHECKOUT VIEW
// ======================================================

export default function EventCheckoutView({
  event,
}: EventSectionProps) {
  const router = useRouter();

  // ====================================================
  // CHECKOUT STATES
  // ====================================================

  const [quantities, setQuantities] =
    useState<CheckoutTicketQuantities>(
      INITIAL_QUANTITIES,
    );

  const [currentTime, setCurrentTime] =
    useState<number | null>(null);

  // ====================================================
  // CHECKOUT CALCULATION STATES
  // ====================================================

  const [checkoutCalculation, setCheckoutCalculation] =
    useState<CheckoutCalculateResponse | null>(null);

  const [isCalculating, setIsCalculating] =
    useState(false);

  const [calculationError, setCalculationError] =
    useState("");

  const [calculatedRequestKey, setCalculatedRequestKey] =
    useState<string | null>(null);

  const [failedRequestKey, setFailedRequestKey] =
    useState<string | null>(null);

  const [retryCount, setRetryCount] =
    useState(0);

  // ====================================================
  // PAYMENT STATES
  // ====================================================

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>("IDLE");

  const [paymentMessage, setPaymentMessage] =
    useState("");

  const [bookingId, setBookingId] =
    useState<string | null>(null);

  const [bookingNumber, setBookingNumber] =
    useState<string | null>(null);

  const [verifiedPaymentId, setVerifiedPaymentId] =
    useState<string | null>(null);

  // React ref rendering error fix.
  // Use state for conditional JSX rendering.

  const [canRetryVerification, setCanRetryVerification] =
    useState(false);

  // ====================================================
  // PAYMENT REFS
  // ====================================================

  // Prevent duplicate payment requests.

  const paymentLockRef = useRef(false);

  const pendingVerificationRef =
    useRef<VerifyEventPaymentRequest | null>(null);

  // Store current booking ID for Razorpay callbacks

  const paymentBookingIdRef =
    useRef<string | null>(null);

  // ====================================================
  // UPDATE CURRENT TIME
  // ====================================================

  useEffect(() => {

    const updateCurrentTime = () => {
      setCurrentTime(Date.now());
    };

    const initialTimer = window.setTimeout(
      updateCurrentTime,
      0,
    );

    const interval = window.setInterval(
      updateCurrentTime,
      1000,
    );

    window.addEventListener(
      "focus",
      updateCurrentTime,
    );

    return () => {

      window.clearTimeout(initialTimer);

      window.clearInterval(interval);

      window.removeEventListener(
        "focus",
        updateCurrentTime,
      );

    };

  }, []);

  // ====================================================
  // DYNAMIC TICKET OPTIONS
  // ====================================================

  const ticketOptions =
    mapCheckoutTicketOptions(event);

  const maxTickets = Math.max(
    0,
    event.maxTicketsPerPerson ?? 1,
  );

  const currency = event.currency || "INR";

  // ====================================================
  // LOCAL TICKET SELECTION SUMMARY
  // ====================================================

  // Used only for selection and capacity validation.
  // All final pricing comes from the backend.

  const summary = mapCheckoutPricingSummary(
    ticketOptions,
    quantities,
  );

  // ====================================================
  // EVENT DATE VALIDATION
  // ====================================================

  const eventStartTime = event.startDateTime
    ? new Date(event.startDateTime).getTime()
    : null;

  const isUpcomingEvent =
    currentTime !== null &&
    eventStartTime !== null &&
    Number.isFinite(eventStartTime) &&
    eventStartTime > currentTime;

  // ====================================================
  // GUEST CAPACITY VALIDATION
  // ====================================================

  const isWithinGuestCapacity =
    event.totalCapacity === null ||
    event.totalCapacity === undefined ||
    summary.totalGuests <= event.totalCapacity;

  // ====================================================
  // VALIDATE TICKET SELECTION
  // ====================================================

  const hasValidTicketSelection =
    summary.totalTickets > 0 &&
    summary.totalTickets <= maxTickets &&
    isWithinGuestCapacity &&
    ticketOptions.every(
      (option) =>
        Number.isInteger(
          quantities[option.type],
        ) &&
        quantities[option.type] >= 0 &&
        quantities[option.type] <= option.capacity,
    );

  // ====================================================
  // CHECKOUT CALCULATION PAYLOAD
  // ====================================================

  const checkoutPayload: CheckoutCalculateRequest = {

    eventDateId: event.eventDateId ?? "",

    tickets: summary.tickets
      .filter(
        (ticket) =>
          Number.isInteger(ticket.quantity) &&
          ticket.quantity > 0,
      )
      .map((ticket) => ({
        ticketType: ticket.type,
        quantity: ticket.quantity,
      })),

  };

  // ====================================================
  // STABLE REQUEST DEPENDENCIES
  // ====================================================

  const checkoutRequestBody =
    JSON.stringify(checkoutPayload);

  const checkoutRequestKey =
    `${event.id}:${checkoutRequestBody}:${retryCount}`;

  // ====================================================
  // PAYMENT STATUS FLAGS
  // ====================================================

  const isPaymentProcessing =
    paymentStatus === "CREATING_ORDER" ||
    paymentStatus === "CHECKOUT_OPEN" ||
    paymentStatus === "VERIFYING";

  const isPaymentVerified =
    paymentStatus === "VERIFIED";

  const isVerificationPending =
    paymentStatus === "VERIFICATION_PENDING";

  const isTicketSelectionLocked =
    isPaymentProcessing ||
    isPaymentVerified ||
    isVerificationPending;

  // ====================================================
  // CHECKOUT CALCULATION ELIGIBILITY
  // ====================================================

  const canCalculate =
    hasValidTicketSelection &&
    Boolean(event.eventDateId) &&
    event.status === "PUBLISHED" &&
    isUpcomingEvent;

  // ====================================================
  // AUTOMATIC CHECKOUT CALCULATION API
  // ====================================================

  useEffect(() => {

    const controller = new AbortController();

    let isActive = true;

    const payload: CheckoutCalculateRequest =
      JSON.parse(checkoutRequestBody);

    // --------------------------------------------------
    // RESET CALCULATION
    // --------------------------------------------------

    if (
      !canCalculate ||
      !payload.eventDateId ||
      payload.tickets.length === 0
    ) {

      const resetTimer = window.setTimeout(() => {

        setCheckoutCalculation(null);

        setCalculatedRequestKey(null);

        setFailedRequestKey(null);

        setCalculationError("");

        setIsCalculating(false);

      }, 0);

      return () => {

        isActive = false;

        window.clearTimeout(resetTimer);

        controller.abort();

      };

    }

    // --------------------------------------------------
    // START LOADING
    // --------------------------------------------------

    const loadingTimer = window.setTimeout(() => {

      setIsCalculating(true);

      setCheckoutCalculation(null);

      setCalculatedRequestKey(null);

      setFailedRequestKey(null);

      setCalculationError("");

    }, 0);

    // --------------------------------------------------
    // CALL CHECKOUT CALCULATION API
    // --------------------------------------------------

    const calculationTimer = window.setTimeout(
      async () => {

        try {

          const response =
            await calculateEventCheckout(
              event.id,
              payload,
              controller.signal,
            );

          if (!isActive) {
            return;
          }

          // Validate response.

          if (
            !response.success ||
            !response.data
          ) {

            throw new Error(
              response.message ||
                "Checkout calculation failed.",
            );

          }

          // Validate event and event date.

          if (
            response.data.eventId !== event.id ||
            response.data.eventDateId !==
              payload.eventDateId
          ) {

            throw new Error(
              "Checkout response does not match the selected event.",
            );

          }

          // Validate ticket quantities.

          const responseTickets =
            response.data.ticketBreakdown;

          const hasMatchingTickets =
            Array.isArray(responseTickets) &&
            responseTickets.length ===
              payload.tickets.length &&
            payload.tickets.every(
              (selectedTicket) =>
                responseTickets.some(
                  (returnedTicket) =>
                    returnedTicket.ticketType ===
                      selectedTicket.ticketType &&
                    returnedTicket.quantity ===
                      selectedTicket.quantity,
                ),
            );

          if (!hasMatchingTickets) {

            throw new Error(
              "Calculated tickets do not match your selection.",
            );

          }

          // Validate final payable amount.

          const totalAmount =
            Number(response.data.totalAmount);

          if (
            typeof response.data.totalAmount !==
              "string" ||
            response.data.totalAmount.trim() === "" ||
            !Number.isFinite(totalAmount) ||
            totalAmount < 0
          ) {

            throw new Error(
              "Invalid checkout amount received.",
            );

          }

          // Store backend calculated pricing.

          setCheckoutCalculation(response);

          setCalculatedRequestKey(
            checkoutRequestKey,
          );

          setFailedRequestKey(null);

          setCalculationError("");

        } catch (error: unknown) {

          if (
            !isActive ||
            axios.isCancel(error)
          ) {
            return;
          }

          setCheckoutCalculation(null);

          setCalculatedRequestKey(null);

          setFailedRequestKey(
            checkoutRequestKey,
          );

          setCalculationError(
            error instanceof Error
              ? error.message
              : "Unable to calculate checkout amount.",
          );

        } finally {

          if (isActive) {

            setIsCalculating(false);

          }

        }

      },

      350,
    );

    // --------------------------------------------------
    // CLEANUP PREVIOUS REQUEST
    // --------------------------------------------------

    return () => {

      isActive = false;

      window.clearTimeout(loadingTimer);

      window.clearTimeout(calculationTimer);

      controller.abort();

    };

  }, [
    event.id,
    canCalculate,
    checkoutRequestBody,
    checkoutRequestKey,
  ]);

  // ====================================================
  // HANDLE TICKET QUANTITY CHANGE
  // ====================================================

  const handleQuantityChange = (
    type: CheckoutTicketType,
    change: number,
  ) => {

    // Ref access inside event handler is allowed.

    if (
      paymentLockRef.current ||
      isTicketSelectionLocked
    ) {
      return;
    }

    if (
      change !== 1 &&
      change !== -1
    ) {
      return;
    }

    setPaymentMessage("");

    setPaymentStatus("IDLE");

    setBookingId(null);

    setBookingNumber(null);

    setVerifiedPaymentId(null);

    setCanRetryVerification(false);

    pendingVerificationRef.current = null;

    setQuantities((previous) => {

      const option = ticketOptions.find(
        (ticket) => ticket.type === type,
      );

      if (!option) {
        return previous;
      }

      const nextQuantity =
        previous[type] + change;

      // Validate individual ticket capacity.

      if (
        nextQuantity < 0 ||
        nextQuantity > option.capacity
      ) {
        return previous;
      }

      const nextQuantities: CheckoutTicketQuantities = {

        ...previous,

        [type]: nextQuantity,

      };

      const nextSummary =
        mapCheckoutPricingSummary(
          ticketOptions,
          nextQuantities,
        );

      // Validate maximum tickets per user.

      if (
        nextSummary.totalTickets > maxTickets
      ) {
        return previous;
      }

      // Validate total guest capacity.

      if (
        event.totalCapacity !== null &&
        event.totalCapacity !== undefined &&
        nextSummary.totalGuests >
          event.totalCapacity
      ) {
        return previous;
      }

      return nextQuantities;

    });

  };

  // ====================================================
  // VALIDATE LATEST API CALCULATION
  // ====================================================

  const hasValidCalculation =
    checkoutCalculation?.success === true &&
    calculatedRequestKey === checkoutRequestKey &&
    !isCalculating;

  const hasCalculationError =
    canCalculate &&
    failedRequestKey === checkoutRequestKey &&
    Boolean(calculationError);

  const isCalculationPending =
    canCalculate &&
    !hasValidCalculation &&
    !hasCalculationError;

  // ====================================================
  // BACKEND CALCULATED PRICING
  // ====================================================

  const calculatedData =
    canCalculate && hasValidCalculation
      ? checkoutCalculation?.data ?? null
      : null;

  // ====================================================
  // FORMAT FINAL PAYABLE AMOUNT
  // ====================================================

  const payableAmount = calculatedData
    ? new Intl.NumberFormat("en-IN", {

        style: "currency",

        currency:
          calculatedData.currency || currency,

        minimumFractionDigits: 2,

        maximumFractionDigits: 2,

      }).format(
        Number(calculatedData.totalAmount),
      )
    : null;

  // ====================================================
  // PAYMENT BUTTON ELIGIBILITY
  // ====================================================

  const canContinue =
    canCalculate &&
    hasValidCalculation &&
    !hasCalculationError &&
    calculatedData !== null &&
    !isTicketSelectionLocked;

  // ====================================================
  // RETRY CHECKOUT CALCULATION
  // ====================================================

  const handleRetryCalculation = () => {

    if (
      !canCalculate ||
      isTicketSelectionLocked
    ) {
      return;
    }

    setCalculationError("");

    setFailedRequestKey(null);

    setRetryCount(
      (previous) => previous + 1,
    );

  };

  // ====================================================
  // VERIFY RAZORPAY PAYMENT
  // ====================================================

 // ====================================================
// VERIFY RAZORPAY PAYMENT AND REDIRECT
// ====================================================

  const completePaymentVerification = async (
    payload: VerifyEventPaymentRequest,
  ) => {

    pendingVerificationRef.current = payload;

    setCanRetryVerification(false);

    setPaymentStatus("VERIFYING");

    setPaymentMessage(
      "Verifying your payment. Please do not close this page.",
    );

    const currentBookingId =
      paymentBookingIdRef.current;

    try {

      // ================================================
      // STEP 1 - VERIFY RAZORPAY PAYMENT
      // ================================================

      const response =
        await verifyEventPayment(payload);

      // Validate backend verification response

      if (!response.success) {
        throw new Error(
          response.message ||
            "Payment verification failed.",
        );
      }

      // ================================================
      // STEP 2 - UPDATE PAYMENT STATUS
      // ================================================

      setVerifiedPaymentId(
        payload.razorpay_payment_id,
      );

      pendingVerificationRef.current = null;

      setCanRetryVerification(false);

      setPaymentStatus("VERIFIED");

      setPaymentMessage(
        response.message ||
          "Your payment has been verified successfully.",
      );

    } catch (error: unknown) {

      // Payment may already have been deducted.
      // Do not allow another payment.

      setPaymentStatus(
        "VERIFICATION_PENDING",
      );

      setCanRetryVerification(true);

      setPaymentMessage(
        error instanceof Error
          ? `${error.message} Please retry verification instead of paying again.`
          : "Payment verification is pending. Please do not pay again.",
      );

      return;

    } finally {

      paymentLockRef.current = false;

    }

    // ================================================
    // STEP 3 - REDIRECT TO BOOKING SUMMARY PAGE
    // ================================================

    if (!currentBookingId) {

      setPaymentMessage(
        "Payment verified, but booking reference is unavailable. Please check My Bookings.",
      );

      return;

    }

    router.replace(
      `/events/booking-summary/${encodeURIComponent(
        currentBookingId,
      )}`,
    );

  };
  // ====================================================
  // RETRY PAYMENT VERIFICATION
  // ====================================================

  const handleRetryVerification = async () => {

    // Ref access inside event handler is allowed.

    const payload =
      pendingVerificationRef.current;

    if (
      !payload ||
      paymentLockRef.current
    ) {
      return;
    }

    paymentLockRef.current = true;

    setCanRetryVerification(false);

    await completePaymentVerification(
      payload,
    );

  };

  // ====================================================
  // CREATE PAYMENT ORDER AND OPEN RAZORPAY
  // ====================================================

  const handleCheckout = async () => {

    // Prevent duplicate payment clicks.

    if (
      paymentLockRef.current ||
      isTicketSelectionLocked
    ) {
      return;
    }

    // Validate event start time.

    if (
      currentTime === null ||
      eventStartTime === null ||
      !Number.isFinite(eventStartTime) ||
      eventStartTime <= currentTime
    ) {

      setPaymentStatus("FAILED");

      setPaymentMessage(
        "This event has already started or the event date is unavailable.",
      );

      return;
    }

    // Validate latest backend checkout calculation.

    if (
      !canContinue ||
      !calculatedData
    ) {
      return;
    }

    // Lock payment button.

    paymentLockRef.current = true;

    setPaymentStatus("CREATING_ORDER");

    setPaymentMessage("");

    setBookingId(null);

    setBookingNumber(null);

    setVerifiedPaymentId(null);

    setCanRetryVerification(false);

    pendingVerificationRef.current = null;
    paymentBookingIdRef.current = null;

    try {

      // ------------------------------------------------
      // STEP 1 - LOAD RAZORPAY SDK
      // ------------------------------------------------

      const Razorpay =
        await loadRazorpay();

      // ------------------------------------------------
      // STEP 2 - PREPARE CREATE ORDER REQUEST
      // ------------------------------------------------

      const orderPayload: CreateEventPaymentOrderRequest = {

        purpose: "EVENT_BOOKING",

        eventId: calculatedData.eventId,

        eventDateId: calculatedData.eventDateId,

        tickets: calculatedData.ticketBreakdown.map(
          (ticket) => ({

            ticketType: ticket.ticketType,

            quantity: ticket.quantity,

          }),
        ),

      };

      // ------------------------------------------------
      // STEP 3 - CREATE PAYMENT ORDER
      // ------------------------------------------------

      // POST /api/payment/create-order

      const orderResponse = await createEventPaymentOrder(orderPayload);
      const orderData = orderResponse.data;

      // Validate booking ID

      if (!orderData.bookingId) {
        throw new Error(
          "Booking ID was not received from the server."
        );
      }

      // Store booking ID in ref

      paymentBookingIdRef.current =
        orderData.bookingId;

      // Store booking details in state

      setBookingId(orderData.bookingId);

      setBookingNumber(
        orderData.eventBookingDetails
          ?.bookingNumber ?? null,
      );

      // ------------------------------------------------
      // STEP 4 - VALIDATE ORDER AMOUNT
      // ------------------------------------------------

      // Convert INR rupees to paise only for comparison.
      // Actual payment amount comes from create-order API.

      const expectedAmountInPaise =
        Math.round(
          Number(calculatedData.totalAmount) * 100,
        );

      if (
        calculatedData.currency !== "INR" ||
        orderData.currency !== calculatedData.currency ||
        orderData.amount !== expectedAmountInPaise
      ) {

        // Refresh checkout calculation.

        setRetryCount(
          (previous) => previous + 1,
        );

        throw new Error(
          "The booking amount or currency has changed or is unsupported. Please review the updated pricing before continuing.",
        );

      }

      // ------------------------------------------------
      // STEP 5 - PREPARE RAZORPAY OPTIONS
      // ------------------------------------------------

      let successHandlerStarted = false;

      let checkoutDismissed = false;

      const options: RazorpayCheckoutOptions = {

        // Public Razorpay key from backend.

        key: orderData.razorpayKeyId,

        // Backend amount in paise.

        amount: orderData.amount,

        currency: orderData.currency,

        name: "Welvors",

        description:
          calculatedData.title ||
          "Event Booking",

        // Razorpay order ID from backend.

        order_id:
          orderData.razorpayOrderId,

        theme: {

          color: "#EE4D78",

        },

        retry: {

          enabled: true,

        },

        // ----------------------------------------------
        // RAZORPAY PAYMENT SUCCESS HANDLER
        // ----------------------------------------------

        handler: async (
          response: VerifyEventPaymentRequest,
        ) => {

          if (successHandlerStarted) {
            return;
          }

          successHandlerStarted = true;

          paymentLockRef.current = true;

          // Validate returned Razorpay order ID.

          if (
            response.razorpay_order_id !==
              orderData.razorpayOrderId
          ) {

            setCanRetryVerification(false);

            setPaymentStatus(
              "VERIFICATION_PENDING",
            );

            setPaymentMessage(
              "Payment order mismatch. Please contact support with your booking reference. Do not pay again.",
            );

            paymentLockRef.current = false;

            return;

          }

          // --------------------------------------------
          // STEP 6 - VERIFY PAYMENT
          // --------------------------------------------

          await completePaymentVerification({

            razorpay_payment_id:
              response.razorpay_payment_id,

            razorpay_order_id:
              response.razorpay_order_id,

            razorpay_signature:
              response.razorpay_signature,

          });

        },

        // ----------------------------------------------
        // RAZORPAY POPUP CLOSE HANDLER
        // ----------------------------------------------

        modal: {

          confirm_close: true,

          escape: true,

          backdropclose: false,

          ondismiss: () => {

            if (
              successHandlerStarted ||
              checkoutDismissed
            ) {
              return;
            }

            checkoutDismissed = true;

            paymentLockRef.current = false;

            // Payment status may be uncertain.
            // Block a second payment until reconciled.

            setPaymentStatus(
              "VERIFICATION_PENDING",
            );

            setCanRetryVerification(false);

            setPaymentMessage(
              "Payment window closed. Please check your booking or payment status before paying again.",
            );

          },

        },

      };

      // ------------------------------------------------
      // STEP 7 - CREATE RAZORPAY INSTANCE
      // ------------------------------------------------

      const razorpay =
        new Razorpay(options);

      // ------------------------------------------------
      // RAZORPAY PAYMENT FAILURE EVENT
      // ------------------------------------------------

      razorpay.on(
        "payment.failed",

        (response) => {

          if (
            successHandlerStarted ||
            checkoutDismissed
          ) {
            return;
          }

          // Razorpay can allow another attempt
          // inside the existing payment popup.

          setPaymentMessage(
            response.error.description ||
              "Payment attempt failed. Please retry in the payment window.",
          );

        },
      );

      // ------------------------------------------------
      // STEP 8 - OPEN RAZORPAY PAYMENT POPUP
      // ------------------------------------------------

      setPaymentStatus(
        "CHECKOUT_OPEN",
      );

      razorpay.open();

    } catch (error: unknown) {

      paymentLockRef.current = false;

      setPaymentStatus("FAILED");

      setPaymentMessage(
        error instanceof Error
          ? error.message
          : "Unable to initiate payment.",
      );

    }

  };

  // ====================================================
  // PAYMENT BUTTON LABEL
  // ====================================================

  const getPaymentButtonLabel = () => {

    switch (paymentStatus) {

      case "CREATING_ORDER":
        return "Creating payment order...";

      case "CHECKOUT_OPEN":
        return "Payment in progress...";

      case "VERIFYING":
        return "Verifying payment...";

      case "VERIFIED":
        return "Payment verified";

      case "VERIFICATION_PENDING":
        return "Verification pending";

      default:
        return isCalculationPending
          ? "Calculating amount..."
          : "Continue to Payment";

    }

  };

  // ====================================================
  // RENDER CHECKOUT PAGE
  // ====================================================

  return (

    <main className="min-h-screen w-full bg-[#FDFDFC]">

      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-6 px-4 py-6 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-8">

        {/* ================= LEFT SECTION ================= */}

        <div className="min-w-0 space-y-5">

          {/* ================= PAGE HEADING ================= */}

          <div>

            <h1 className="text-[26px] font-extrabold text-[#202020]">

              Book your spot

            </h1>

            <p className="mt-1 text-[14px] text-[#908B85]">

              Select tickets for yourself and your guests.

            </p>

          </div>

          {/* ================= EVENT SUMMARY ================= */}

          <CheckoutEventSummary
            event={event}
          />

          {/* ================= TICKET SELECTOR ================= */}

          <fieldset
            disabled={isTicketSelectionLocked}
            className={`min-w-0 border-0 p-0 transition-opacity duration-300 ${
              isTicketSelectionLocked
                ? "pointer-events-none opacity-60"
                : "opacity-100"
            }`}
          >

            <CheckoutTicketSelector
              options={ticketOptions}
              quantities={quantities}
              maxTickets={maxTickets}
              totalTickets={summary.totalTickets}
              currency={currency}
              onQuantityChange={handleQuantityChange}
            />

          </fieldset>

        </div>

        {/* ================= RIGHT SECTION ================= */}

        <aside className="min-w-0 space-y-4 rounded-[24px] border border-[#EAE6E2] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-5 lg:sticky lg:top-24">

          {/* ================= BOOKING SUMMARY ================= */}

          <h2 className="text-[20px] font-bold text-[#202020]">

            Booking summary

          </h2>

          {/* ================= PRICE BREAKDOWN ================= */}

          <div aria-busy={isCalculationPending}>

            <CheckoutPriceSummary
              calculation={calculatedData}
              currency={currency}
              isCalculating={isCalculationPending}
              totalTickets={summary.totalTickets}
            />

          </div>

          {/* ================= CALCULATION ERROR ================= */}

          {hasCalculationError &&
            !isTicketSelectionLocked && (

              <div
                role="alert"
                className="rounded-[12px] border border-[#F5CED5] bg-[#FFF1F3] p-3"
              >

                <div className="flex items-start gap-2">

                  <AlertCircle
                    size={17}
                    className="mt-[2px] shrink-0 text-[#B83250]"
                  />

                  <p className="text-[13px] leading-5 font-medium text-[#B83250]">

                    {calculationError}

                  </p>

                </div>

                <button
                  type="button"
                  disabled={isTicketSelectionLocked}
                  onClick={handleRetryCalculation}
                  className="mt-2 cursor-pointer text-[12px] font-bold text-[#C8325B] underline underline-offset-2 disabled:opacity-50"
                >

                  Try again

                </button>

              </div>

            )}

          {/* ================= EVENT START DATE ================= */}

          {currentTime !== null &&
            !isUpcomingEvent &&
            !isTicketSelectionLocked && (

              <div
                role="status"
                className="rounded-[12px] border border-[#F5CED5] bg-[#FFF1F3] p-3 text-[13px] leading-5 font-medium text-[#B83250]"
              >

                {eventStartTime === null ||
                !Number.isFinite(eventStartTime)
                  ? "Event date is unavailable."
                  : "This event has already started. Booking is unavailable."}

              </div>

            )}

          {/* ================= EVENT STATUS ================= */}

          {event.status !== "PUBLISHED" &&
            !isTicketSelectionLocked && (

              <div
                role="status"
                className="rounded-[12px] border border-[#F5CED5] bg-[#FFF1F3] p-3 text-[13px] leading-5 font-medium text-[#B83250]"
              >

                This event is currently unavailable for booking.

              </div>

            )}

          {/* ================= MISSING EVENT DATE ================= */}

          {!event.eventDateId &&
            !isTicketSelectionLocked && (

              <div
                role="status"
                className="rounded-[12px] border border-[#F5CED5] bg-[#FFF1F3] p-3 text-[13px] leading-5 font-medium text-[#B83250]"
              >

                Event date is unavailable.

              </div>

            )}

          {/* ================= PAYMENT BUTTON ================= */}

          <button
            type="button"
            disabled={!canContinue}
            onClick={handleCheckout}
            className={`flex min-h-[58px] w-full cursor-pointer items-center justify-center gap-3 rounded-[18px] px-4 py-3 text-white transition-all duration-300 disabled:cursor-not-allowed ${
              isPaymentVerified
                ? "bg-[#16834A]"
                : "bg-linear-to-r from-[#EE4D78] to-[#C8325B] shadow-[0_8px_24px_rgba(238,77,120,0.20)] hover:brightness-105 disabled:opacity-60"
            }`}
          >

            {isPaymentVerified ? (

              <>

                <CheckCircle2
                  size={20}
                  className="shrink-0"
                />

                <span className="text-[15px] font-extrabold">

                  Payment verified

                </span>

              </>

            ) : isPaymentProcessing ||
              isCalculationPending ? (

              <>

                <LoaderCircle
                  size={20}
                  className="shrink-0 animate-spin"
                />

                <span className="text-[15px] font-bold">

                  {getPaymentButtonLabel()}

                </span>

              </>

            ) : isVerificationPending ? (

              <>

                <AlertCircle
                  size={20}
                  className="shrink-0"
                />

                <span className="text-[15px] font-bold">

                  Verification pending

                </span>

              </>

            ) : (

              <>

                <div className="flex min-w-0 flex-1 flex-col items-start">

                  <span className="text-[15px] leading-[20px] font-extrabold">

                    Continue to Payment

                  </span>

                  {payableAmount && (

                    <span className="mt-1 text-[12px] font-medium text-white/85">

                      Inclusive of applicable GST

                    </span>

                  )}

                </div>

                {payableAmount && (

                  <span className="shrink-0 text-[17px] font-extrabold tabular-nums">

                    {payableAmount}

                  </span>

                )}

                <ArrowRight
                  size={19}
                  className="shrink-0"
                />

              </>

            )}

          </button>

          {/* ================= PAYMENT VERIFIED ================= */}

          {isPaymentVerified && (

            <div
              role="status"
              className="space-y-3 rounded-[18px] border border-[#BBE6CB] bg-[#ECFDF3] p-4"
            >

              <div className="flex items-start gap-3">

                <CheckCircle2
                  size={24}
                  className="shrink-0 text-[#16834A]"
                />

                <div>

                  <h3 className="text-[16px] font-extrabold text-[#16834A]">

                    Payment successful!

                  </h3>

                  <p className="mt-1 text-[12px] leading-5 text-[#39744F]">

                    {paymentMessage}

                  </p>

                </div>

              </div>

              {/* Booking number */}

              {bookingNumber && (

                <div className="rounded-xl bg-white/80 p-3">

                  <p className="text-[11px] text-[#39744F]">

                    Booking number

                  </p>

                  <p className="mt-1 break-all text-[13px] font-bold text-[#16834A]">

                    {bookingNumber}

                  </p>

                </div>

              )}

              {bookingId && (
                <button
                  type="button"
                  onClick={() => router.replace(`/events/booking-summary/${encodeURIComponent(bookingId)}`)}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#16834A] px-4 py-3 text-sm font-bold text-white"
                >
                  View Booking Summary <ArrowRight size={18} />
                </button>
              )}

              {/* Payment ID */}

              {verifiedPaymentId && (

                <div>

                  <p className="text-[11px] text-[#39744F]">

                    Payment ID

                  </p>

                  <p className="mt-1 break-all text-[12px] font-semibold text-[#16834A]">

                    {verifiedPaymentId}

                  </p>

                </div>

              )}

            </div>

          )}

          {/* ================= VERIFICATION PENDING ================= */}

          {isVerificationPending && (

            <div
              role="alert"
              className="space-y-3 rounded-[16px] border border-[#EFD5A4] bg-[#FFF7E8] p-4"
            >

              <div className="flex items-start gap-2">

                <AlertCircle
                  size={20}
                  className="shrink-0 text-[#986818]"
                />

                <div>

                  <h3 className="text-[14px] font-bold text-[#986818]">

                    Payment verification pending

                  </h3>

                  <p className="mt-1 text-[12px] leading-5 text-[#80551E]">

                    {paymentMessage}

                  </p>

                </div>

              </div>

              {bookingId && (

                <p className="break-all text-[12px] text-[#80551E]">

                  Booking reference: {bookingId}

                </p>

              )}

              {/* =======================================
                  REACT REF RENDERING ERROR FIX

                  Do not access:
                  pendingVerificationRef.current

                  Use React state instead.
              ======================================= */}

              {bookingId && (
                <button
                  type="button"
                  onClick={() => router.push(`/events/booking-summary/${encodeURIComponent(bookingId)}`)}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#986818] bg-white px-3 py-2 text-[13px] font-bold text-[#986818]"
                >
                  Check Booking Status <ArrowRight size={16} />
                </button>
              )}

              {canRetryVerification && (

                <button
                  type="button"
                  onClick={handleRetryVerification}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#986818] px-3 py-2 text-[13px] font-bold text-white"
                >

                  Retry payment verification

                </button>

              )}

            </div>

          )}

          {/* ================= PAYMENT FAILURE ================= */}

          {paymentStatus === "FAILED" && (

            <div
              role="alert"
              className="flex items-start gap-2 rounded-[12px] border border-[#F5CED5] bg-[#FFF1F3] p-3"
            >

              <AlertCircle
                size={18}
                className="mt-[2px] shrink-0 text-[#B83250]"
              />

              <p className="text-[13px] leading-5 font-medium text-[#B83250]">

                {paymentMessage}

              </p>

            </div>

          )}

          {/* ================= PAYMENT CANCELLED ================= */}

          {paymentStatus === "CANCELLED" && (

            <div
              role="status"
              className="rounded-[12px] border border-[#EFD5A4] bg-[#FFF7E8] p-3 text-[12px] leading-5 text-[#80551E]"
            >

              {paymentMessage}

            </div>

          )}

          {/* ================= PAYMENT PROGRESS MESSAGE ================= */}

          {isPaymentProcessing &&
            paymentMessage && (

              <p
                role="status"
                className="rounded-xl bg-[#FFF3F6] p-3 text-[12px] leading-5 text-[#C8325B]"
              >

                {paymentMessage}

              </p>

            )}

          {/* ================= SECURE PAYMENT ================= */}

          <div className="space-y-2 pt-1 text-center">

            <p className="flex items-center justify-center gap-1.5 text-[12px] text-[#908B85]">

              <LockKeyhole size={14} />

              Secured by Razorpay

            </p>

            <p className="text-[12px] text-[#908B85]">

              Max {maxTickets}{" "}

              {maxTickets === 1
                ? "ticket"
                : "tickets"}{" "}

              per user

            </p>

          </div>

        </aside>

      </div>

    </main>

  );

}
