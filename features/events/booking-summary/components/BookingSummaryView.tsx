"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";

import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  CheckCircle2,
  Ticket,
  CreditCard,
  AlertCircle,
  ShieldCheck,
  Navigation,
  Users,
  QrCode,
  ScanLine,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Copy,
  Check,
} from "lucide-react";

import type {
  BookingSummaryData,
} from "../types/bookingSummary.types";

import {
  formatCurrency,
  formatBookingDate,
  formatBookingTime,
  getTicketLabel,
} from "../utils/bookingSummary.utils";

// ======================================================
// TYPES
// ======================================================

interface BookingSummaryViewProps {
  data: BookingSummaryData;
}

// ======================================================
// PAYMENT ROW
// ======================================================

function PaymentRow({
  label,
  value,
  discount = false,
}: {
  label: string;
  value: string;
  discount?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="text-[13px] text-[#77716D]">
        {label}
      </span>

      <span
        className={`text-right text-[13px] font-semibold ${
          discount
            ? "text-[#16894E]"
            : "text-[#292524]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

// ======================================================
// INFORMATION ROW
// ======================================================

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF0F4] text-[#D43D69]">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-medium text-[#928B86]">
          {label}
        </p>

        <p className="break-words text-[12px] font-semibold leading-relaxed text-[#292524]">
          {value}
        </p>
      </div>
    </div>
  );
}

// ======================================================
// MAIN BOOKING SUMMARY VIEW
// ======================================================

export default function BookingSummaryView({
  data,
}: BookingSummaryViewProps) {

  const { booking, payment, event } = data;

  // ====================================================
  // STATES
  // ====================================================

  const [activeTicketIndex, setActiveTicketIndex] =
    useState(0);

  const [showQrModal, setShowQrModal] =
    useState(false);

  const [copied, setCopied] =
    useState(false);

  const [failedQrCodeUrl, setFailedQrCodeUrl] =
    useState<string | null>(null);

  // ====================================================
  // BOOKING STATUS
  // ====================================================

  const isPaid =
    booking.paymentStatus === "PAID";

  const isConfirmed =
    booking.status === "CONFIRMED" && isPaid;

  const isCancelled =
    booking.status === "CANCELLED";

  const isAttended =
    booking.status === "ATTENDED";

  const isPast =
    booking.displayStatus === "PAST";

  const isMultiDay =
    event.eventDurationType === "MULTI_DAY";

  const isSuccess =
    !isCancelled &&
    (isConfirmed || isAttended);

  // ====================================================
  // TICKET DETAILS
  // ====================================================

  const tickets = booking.tickets ?? [];

  const currentTicketIndex = Math.min(
    activeTicketIndex,
    Math.max(0, tickets.length - 1),
  );

  const activeTicket =
    tickets[currentTicketIndex] ?? null;

  const hasMultipleTickets =
    tickets.length > 1;

  const qrCodeUrl =
    activeTicket?.qrCodeUrl || null;

  const qrImageFailed =
    qrCodeUrl !== null &&
    failedQrCodeUrl === qrCodeUrl;

  const hasQrCode =
    Boolean(qrCodeUrl) && !qrImageFailed;

  const canUseEntryPass =
    isConfirmed &&
    !isPast &&
    activeTicket?.status === "CONFIRMED";

 

  // ====================================================
  // QR MODAL SCROLL LOCK AND ESCAPE KEY
  // ====================================================

  useEffect(() => {

    if (!showQrModal) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape") {
        setShowQrModal(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {

      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );

    };

  }, [showQrModal]);

  // ====================================================
  // COPY STATE RESET
  // ====================================================

  useEffect(() => {

    if (!copied) return;

    const timer = window.setTimeout(() => {
      setCopied(false);
    }, 2000);

    return () => window.clearTimeout(timer);

  }, [copied]);

  // ====================================================
  // COPY BOOKING NUMBER
  // ====================================================

  const handleCopyBookingNumber = async () => {

    try {

      await navigator.clipboard.writeText(
        booking.bookingNumber,
      );

      setCopied(true);

    } catch (error) {

      console.error(
        "Unable to copy booking number",
        error,
      );

    }

  };

  // ====================================================
  // TICKET NAVIGATION
  // ====================================================

  const handlePreviousTicket = () => {

    setFailedQrCodeUrl(null);

    setActiveTicketIndex(
      Math.max(0, currentTicketIndex - 1),
    );

  };

  const handleNextTicket = () => {

    setFailedQrCodeUrl(null);

    setActiveTicketIndex(
      Math.min(
        tickets.length - 1,
        currentTicketIndex + 1,
      ),
    );

  };

  // ====================================================
  // CURRENCY
  // ====================================================

  const money = (amount: number) =>
    formatCurrency(
      Number(amount || 0),
      booking.currency || "INR",
    );

  const originalTicketAmount =
    Number(booking.ticketAmount || 0) +
    Number(booking.discountAmount || 0);

  // ====================================================
  // EVENT DATE AND TIME
  // ====================================================

  const timezone =
    event.timezone || "Asia/Kolkata";

  const startDate = formatBookingDate(
    event.startDateTime,
    timezone,
  );

  const endDate = formatBookingDate(
    event.endDateTime,
    timezone,
  );

  const startTime = formatBookingTime(
    event.startDateTime,
    timezone,
  );

  const endTime = formatBookingTime(
    event.endDateTime,
    timezone,
  );

  // ====================================================
  // EVENT IMAGE
  // ====================================================

  const image =
    event.heroImage ||
    event.photos?.[0]?.photoUrl ||
    null;

  // ====================================================
  // EVENT LOCATION
  // ====================================================

  const venueName = isMultiDay
    ? event.tripDetails?.destinationPlace
    : event.venueName;

  const address = isMultiDay
    ? [
        event.tripDetails?.pickupCity,
        event.tripDetails?.pickupPoint,
      ]
        .filter(Boolean)
        .join(" · ")
    : event.fullAddress;

  const mapsLink =
    event.googleMapsLink ||
    event.venue?.googleMapsLink;

  const safeMapsLink =
    mapsLink?.startsWith("https://")
      ? mapsLink
      : null;

  // ====================================================
  // BOOKING STATUS TITLE
  // ====================================================

  const statusTitle = isCancelled
    ? "Booking cancelled"
    : isAttended
      ? "Event attended!"
      : isConfirmed
        ? "Booking confirmed!"
        : "Booking summary";

  const statusDescription = isCancelled
    ? "Your reservation has been cancelled."
    : isAttended
      ? "Thank you for being part of the experience."
      : isConfirmed && isPast
        ? "View your previous booking and payment details."
        : isConfirmed
          ? "You're all set! Your next experience awaits."
          : "View your booking and payment details.";

  // ====================================================
  // PAGE DESIGN
  // ====================================================

  return (
    <main className="w-full bg-[#FAF8F7]">

      <div className="mx-auto w-full max-w-[1240px] px-3 py-3 sm:px-5 lg:px-6 lg:py-4">

        {/* ============================================
            TOP NAVIGATION
        ============================================ */}

        <div className="mb-3 flex items-center justify-between gap-3">

          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#D43D69] transition hover:text-[#B72B54]"
          >
            <ArrowLeft size={16} />
            Back to events
          </Link>

          <span className="text-[11px] font-medium text-[#928B86]">
            Booking summary
          </span>

        </div>

        {/* ============================================
            SUCCESS HEADER
        ============================================ */}

        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#EEE7E3] bg-white px-4 py-3">

          <div className="flex items-center gap-3">

            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                isSuccess
                  ? "bg-[#E8F7EE] text-[#16894E]"
                  : "bg-[#FFF1E8] text-[#D97706]"
              }`}
            >
              {isSuccess ? (
                <CheckCircle2 size={25} />
              ) : (
                <AlertCircle size={25} />
              )}
            </div>

            <div>

              <h1 className="text-[19px] font-bold tracking-tight text-[#24201E] sm:text-[22px]">
                {statusTitle}
              </h1>

              <p className="mt-0.5 text-[11px] text-[#827A75] sm:text-[12px]">
                {statusDescription}
              </p>

            </div>

          </div>

          <span
            className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
              isPaid
                ? "bg-[#E8F7EE] text-[#16894E]"
                : "bg-[#FFF1E8] text-[#D97706]"
            }`}
          >
            {isPaid
              ? "Payment received"
              : booking.paymentStatus.replace(/_/g, " ")}
          </span>

        </div>

        {/* ============================================
            MAIN THREE COLUMN LAYOUT
        ============================================ */}

        <div className="grid items-stretch gap-3 md:grid-cols-2 xl:grid-cols-[1.1fr_1fr_0.95fr]">

          {/* ==========================================
              COLUMN 1 - EVENT DETAILS
          ========================================== */}

          <section className="flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#EEE7E3] bg-white">

            {/* EVENT COVER IMAGE */}

            <div className="relative h-[145px] shrink-0 overflow-hidden bg-[#F5E8EC] xl:h-[150px]">

              {image ? (
                <img
                  src={image}
                  alt={event.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[#D43D69]">
                  <Ticket size={45} />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3">

                <span className="mb-1 inline-flex rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                  {isMultiDay
                    ? "Multi-day experience"
                    : "Single-day event"}
                </span>

                <h2 className="text-[20px] font-bold leading-tight text-white">
                  {event.title}
                </h2>

              </div>

            </div>

            {/* EVENT INFORMATION */}

            <div className="flex flex-1 flex-col gap-3 p-3">

              <h3 className="text-[14px] font-bold text-[#292524]">
                Event details
              </h3>

              <div className="grid grid-cols-2 gap-x-2 gap-y-3">

                <InfoRow
                  icon={<CalendarDays size={16} />}
                  label="Event date"
                  value={
                    isMultiDay
                      ? `${startDate} – ${endDate}`
                      : startDate
                  }
                />

                <InfoRow
                  icon={<Clock3 size={16} />}
                  label="Event time"
                  value={`${startTime} – ${endTime}`}
                />

                <InfoRow
                  icon={<Ticket size={16} />}
                  label="Total tickets"
                  value={`${booking.ticketCount} ${
                    booking.ticketCount === 1
                      ? "ticket"
                      : "tickets"
                  }`}
                />

                <InfoRow
                  icon={<Users size={16} />}
                  label="Total guests"
                  value={`${booking.guestCount} ${
                    booking.guestCount === 1
                      ? "guest"
                      : "guests"
                  }`}
                />

              </div>

              {/* LOCATION */}

              <div className="rounded-xl bg-[#FAF8F7] p-3">

                <div className="flex items-start justify-between gap-2">

                  <div className="flex min-w-0 items-start gap-2">

                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-[#D43D69]"
                    />

                    <div className="min-w-0">

                      <p className="text-[10px] text-[#928B86]">
                        {isMultiDay
                          ? "Destination & pickup"
                          : "Event venue"}
                      </p>

                      <p className="mt-0.5 text-[13px] font-bold text-[#292524]">
                        {venueName || "Event location"}
                      </p>

                      {address && (
                        <p className="mt-1 break-words text-[11px] leading-relaxed text-[#827A75]">
                          {address}
                        </p>
                      )}

                    </div>

                  </div>

                  {safeMapsLink && (
                    <a
                      href={safeMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open event directions"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#EEDDE3] bg-white text-[#D43D69] transition hover:bg-[#FFF0F4]"
                    >
                      <Navigation size={15} />
                    </a>
                  )}

                </div>

              </div>

              {/* BOOKING REFERENCE */}

              <div className="mt-auto rounded-xl border border-dashed border-[#E8DDE0] p-3">

                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#928B86]">
                  Booking reference
                </p>

                <div className="mt-1 flex items-center justify-between gap-2">

                  <p className="min-w-0 break-all text-[11px] font-bold text-[#292524]">
                    {booking.bookingNumber}
                  </p>

                  <button
                    type="button"
                    onClick={handleCopyBookingNumber}
                    aria-label="Copy booking reference"
                    className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md bg-[#FFF0F4] text-[#D43D69]"
                  >
                    {copied ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>

                </div>

              </div>

            </div>

          </section>

          {/* ==========================================
              COLUMN 2 - DIGITAL QR ENTRY PASS
          ========================================== */}

          <section className="relative flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#EBDCE2] bg-white">

            {/* TICKET HEADER */}

            <div className="flex items-center justify-between gap-2 bg-[#D43D69] px-4 py-3 text-white">

              <div className="flex items-center gap-2">

                <Ticket size={20} />

                <div>

                  <h2 className="text-[14px] font-bold">
                    Digital entry pass
                  </h2>

                  <p className="text-[10px] text-white/80">
                    Your event ticket
                  </p>

                </div>

              </div>

              {activeTicket && (
                <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold">
                  {currentTicketIndex + 1} / {tickets.length}
                </span>
              )}

            </div>

            {activeTicket ? (
              <>

                {/* QR CODE SECTION */}

                <div className="flex flex-col items-center px-3 pb-3 pt-4">

                  <div
                    className={`mb-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold ${
                      canUseEntryPass
                        ? "bg-[#E8F7EE] text-[#16894E]"
                        : "bg-[#F4F1EF] text-[#706B66]"
                    }`}
                  >

                    {canUseEntryPass && (
                      <CheckCircle2 size={12} />
                    )}

                    {isPast
                      ? "Past event"
                      : activeTicket.status.replace(/_/g, " ")}

                  </div>

                  {/* QR CODE FRAME */}

                  <div className="relative rounded-[18px] border border-[#E8DFDB] bg-white p-3 shadow-sm">

                    {hasQrCode && canUseEntryPass ? (
                      <>

                        <img
                          src={qrCodeUrl!}
                          alt={`Entry QR code for ticket ${activeTicket.ticketId}`}
                          onError={() =>
                            setFailedQrCodeUrl(qrCodeUrl)
                          }
                          className="h-[150px] w-[150px] object-contain sm:h-[165px] sm:w-[165px]"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowQrModal(true)
                          }
                          aria-label="Enlarge QR code"
                          className="absolute -right-2 -top-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EBDCE2] bg-white text-[#D43D69] shadow-md transition hover:bg-[#FFF0F4]"
                        >
                          <Maximize2 size={14} />
                        </button>

                      </>
                    ) : (
                      <div className="flex h-[150px] w-[150px] flex-col items-center justify-center gap-2 rounded-xl bg-[#FAF8F7] sm:h-[165px] sm:w-[165px]">

                        <QrCode
                          size={58}
                          strokeWidth={1}
                          className="text-[#CBBEC2]"
                        />

                        <p className="px-3 text-center text-[11px] font-medium text-[#928B86]">
                          {!canUseEntryPass
                            ? "Entry pass inactive"
                            : "QR code unavailable"}
                        </p>

                      </div>
                    )}

                  </div>

                  <p className="mt-2 text-[11px] font-semibold text-[#706B66]">
                    {hasQrCode && canUseEntryPass
                      ? "Scan at event entrance"
                      : "Entry QR unavailable"}
                  </p>

                </div>

                {/* PERFORATED TICKET DIVIDER */}

                <div className="relative mx-3 border-t border-dashed border-[#E1D5D9]">

                  <div className="absolute -left-5 -top-2.5 h-5 w-5 rounded-full border border-[#EBDCE2] bg-[#FAF8F7]" />

                  <div className="absolute -right-5 -top-2.5 h-5 w-5 rounded-full border border-[#EBDCE2] bg-[#FAF8F7]" />

                </div>

                {/* TICKET INFORMATION */}

                <div className="flex flex-1 flex-col gap-2.5 px-4 py-3">

                  <div className="grid grid-cols-2 gap-2">

                    <div>

                      <p className="text-[10px] text-[#928B86]">
                        Ticket type
                      </p>

                      <p className="mt-0.5 text-[13px] font-bold text-[#292524]">
                        {getTicketLabel(
                          activeTicket.ticketType,
                        )}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-[10px] text-[#928B86]">
                        Guests
                      </p>

                      <p className="mt-0.5 text-[13px] font-bold text-[#292524]">
                        {activeTicket.guestCount}
                      </p>

                    </div>

                  </div>

                  <div>

                    <p className="text-[10px] text-[#928B86]">
                      Ticket ID
                    </p>

                    <p className="mt-0.5 break-all text-[11px] font-semibold text-[#292524]">
                      {activeTicket.ticketId}
                    </p>

                  </div>

                  {/* MULTIPLE TICKET NAVIGATION */}

                  {hasMultipleTickets && (
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-[#FAF8F7] p-2">

                      <button
                        type="button"
                        onClick={handlePreviousTicket}
                        disabled={currentTicketIndex === 0}
                        aria-label="Previous ticket"
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#EBDCE2] bg-white text-[#D43D69] disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ChevronLeft size={18} />
                      </button>

                      <span className="text-[11px] font-semibold text-[#706B66]">
                        Ticket {currentTicketIndex + 1} of{" "}
                        {tickets.length}
                      </span>

                      <button
                        type="button"
                        onClick={handleNextTicket}
                        disabled={
                          currentTicketIndex ===
                          tickets.length - 1
                        }
                        aria-label="Next ticket"
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#EBDCE2] bg-white text-[#D43D69] disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ChevronRight size={18} />
                      </button>

                    </div>
                  )}

                </div>

                {/* QR INSTRUCTIONS */}

                <div className="mt-auto flex items-center justify-center gap-2 border-t border-dashed border-[#EBDCE2] bg-[#FFF5F8] px-3 py-3">

                  <ScanLine
                    size={17}
                    className="shrink-0 text-[#D43D69]"
                  />

                  <p className="text-[10px] font-medium text-[#A64A66]">
                    {hasQrCode && canUseEntryPass
                      ? "Show this QR code at the entrance."
                      : "No active entry QR code available."}
                  </p>

                </div>

              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">

                <Ticket
                  size={45}
                  className="text-[#CBBEC2]"
                />

                <p className="text-[13px] text-[#928B86]">
                  No tickets available
                </p>

              </div>
            )}

          </section>

          {/* ==========================================
              COLUMN 3 - PAYMENT SUMMARY
          ========================================== */}

          <section className="flex min-w-0 flex-col rounded-[20px] border border-[#EEE7E3] bg-white p-4 md:col-span-2 xl:col-span-1">

            {/* PAYMENT HEADER */}

            <div className="mb-3 flex items-center gap-2.5">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F4] text-[#D43D69]">
                <CreditCard size={20} />
              </div>

              <div>

                <h2 className="text-[16px] font-bold text-[#292524]">
                  Payment summary
                </h2>

                <p className="text-[10px] text-[#928B86]">
                  Complete payment breakdown
                </p>

              </div>

            </div>

            {/* PAYMENT BREAKDOWN */}

            <div className="rounded-xl bg-[#FAF8F7] px-3 py-2">

              <PaymentRow
                label={`Ticket price (${booking.ticketCount})`}
                value={money(originalTicketAmount)}
              />

              {Number(booking.discountAmount) > 0 && (
                <PaymentRow
                  label="Discount"
                  value={`−${money(
                    booking.discountAmount,
                  )}`}
                  discount
                />
              )}

              <PaymentRow
                label="Platform fee"
                value={money(booking.platformFee)}
              />

              <PaymentRow
                label="GST"
                value={money(booking.gstAmount)}
              />

              {booking.couponCode && (
                <PaymentRow
                  label="Coupon"
                  value={booking.couponCode}
                  discount
                />
              )}

            </div>

            {/* TOTAL PAID */}

            <div className="my-3 rounded-xl border border-[#F3DCE4] bg-[#FFF5F8] p-3">

              <div className="flex flex-wrap items-center justify-between gap-2">

                <div>

                  <p className="text-[12px] font-semibold text-[#827A75]">
                    {isPaid
                      ? "Total paid"
                      : "Total amount"}
                  </p>

                  <p className="mt-0.5 text-[10px] text-[#928B86]">
                    Inclusive of taxes
                  </p>

                </div>

                <p className="text-[25px] font-bold tracking-tight text-[#D43D69]">
                  {money(
                    isPaid
                      ? booking.paidAmount
                      : booking.totalAmount,
                  )}
                </p>

              </div>

            </div>

            {/* TRANSACTION DETAILS */}

            {payment && (
              <div className="space-y-2">

                <div className="flex items-center justify-between gap-2">

                  <span className="text-[11px] text-[#928B86]">
                    Payment gateway
                  </span>

                  <span className="text-[12px] font-semibold text-[#292524]">
                    Razorpay
                  </span>

                </div>

                {payment.paidVia && (
                  <div className="flex items-center justify-between gap-2">

                    <span className="text-[11px] text-[#928B86]">
                      Payment method
                    </span>

                    <span className="text-[12px] font-semibold capitalize text-[#292524]">
                      {payment.paidVia}
                    </span>

                  </div>
                )}

                <div className="flex items-center justify-between gap-2">

                  <span className="text-[11px] text-[#928B86]">
                    Payment status
                  </span>

                  <span
                    className={`text-[11px] font-bold ${
                      isPaid
                        ? "text-[#16894E]"
                        : "text-[#706B66]"
                    }`}
                  >
                    {payment.status.replace(/_/g, " ")}
                  </span>

                </div>

                {payment.paidAt && (
                  <div className="flex items-center justify-between gap-2">

                    <span className="text-[11px] text-[#928B86]">
                      Payment date
                    </span>

                    <span className="text-right text-[11px] font-semibold text-[#292524]">
                      {formatBookingDate(
                        payment.paidAt,
                        timezone,
                      )}
                    </span>

                  </div>
                )}

                <div className="border-t border-dashed border-[#E5DEDA] pt-2">

                  <p className="text-[10px] text-[#928B86]">
                    Transaction ID
                  </p>

                  <p className="mt-1 break-all text-[11px] font-semibold text-[#292524]">
                    {payment.razorpayPaymentId ||
                      payment.transactionId ||
                      "Not available"}
                  </p>

                </div>

              </div>
            )}

            {/* SECURE PAYMENT */}

            {isPaid && (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#EDF8F1] p-2.5">

                <ShieldCheck
                  size={21}
                  className="shrink-0 text-[#16894E]"
                />

                <div>

                  <p className="text-[11px] font-bold text-[#16894E]">
                    Payment received successfully
                  </p>

                  <p className="mt-0.5 text-[10px] text-[#518565]">
                    Your payment is securely recorded.
                  </p>

                </div>

              </div>
            )}

            {/* ACTION BUTTON */}

            <div className="mt-auto pt-3">

              <Link
                href="/events"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D43D69] px-3 py-3 text-[12px] font-bold text-white transition hover:bg-[#BD315A]"
              >
                Explore more events
                <ArrowRight size={16} />
              </Link>

            </div>

          </section>

        </div>

        {/* ============================================
            COMPACT FOOTER
        ============================================ */}

        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-3 text-[10px] text-[#928B86]">

          <ShieldCheck
            size={13}
            className="text-[#D43D69]"
          />

          <span>Safe bookings</span>
          <span>·</span>
          <span>Secure payments</span>
          <span>·</span>
          <span>Welvors</span>

        </div>

      </div>

      {/* ==============================================
          ENLARGED QR CODE MODAL
      ============================================== */}

      {showQrModal &&
        hasQrCode &&
        canUseEntryPass &&
        activeTicket && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setShowQrModal(false)}
          >

            <div
              role="dialog"
              aria-modal="true"
              aria-label="Event entry QR code"
              onClick={(event) =>
                event.stopPropagation()
              }
              className="relative w-full max-w-[370px] rounded-[26px] bg-white p-5 text-center shadow-2xl"
            >

              {/* CLOSE BUTTON */}

              <button
                type="button"
                autoFocus
                onClick={() =>
                  setShowQrModal(false)
                }
                aria-label="Close QR code"
                className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F5F1EF] text-[#706B66] hover:bg-[#FFE7EF]"
              >
                <X size={18} />
              </button>

              {/* MODAL HEADER */}

              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF0F4] text-[#D43D69]">
                <QrCode size={24} />
              </div>

              <h2 className="text-[21px] font-bold text-[#292524]">
                Your entry pass
              </h2>

              <p className="mt-1 text-[12px] text-[#928B86]">
                {event.title}
              </p>

              {/* LARGE QR CODE */}

              <div className="mx-auto my-4 flex w-fit max-w-full items-center justify-center rounded-[18px] border border-[#EEE7E3] bg-white p-3">

                <img
                  src={qrCodeUrl!}
                  alt="Event entry QR code"
                  className="aspect-square w-[240px] max-w-full object-contain"
                  onError={() => {
                    setFailedQrCodeUrl(qrCodeUrl);
                    setShowQrModal(false);
                  }}
                />

              </div>

              {/* TICKET DETAILS */}

              <p className="text-[14px] font-bold text-[#292524]">
                {getTicketLabel(
                  activeTicket.ticketType,
                )}
              </p>

              <p className="mt-1 break-all text-[11px] text-[#928B86]">
                {activeTicket.ticketId}
              </p>

              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#FFF0F4] p-3">

                <ScanLine
                  size={17}
                  className="shrink-0 text-[#D43D69]"
                />

                <p className="text-[12px] font-medium text-[#D43D69]">
                  Show this code at the entrance
                </p>

              </div>

              {hasMultipleTickets && (
                <p className="mt-3 text-[11px] text-[#928B86]">
                  Ticket {currentTicketIndex + 1} of{" "}
                  {tickets.length}
                </p>
              )}

            </div>

          </div>
        )}

    </main>
  );
}