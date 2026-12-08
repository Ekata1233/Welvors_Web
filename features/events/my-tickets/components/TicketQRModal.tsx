"use client";

import {
  useEffect,
  useState,
} from "react";

import { createPortal } from "react-dom";

import Link from "next/link";

import {
  X,
  CalendarDays,
  MapPin,
  Clock3,
  QrCode,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Ticket,
  Copy,
  Check,
} from "lucide-react";

import { getBookingSummary } from "../../booking-summary/services/bookingSummary.service";

import type {
  BookingSummaryData,
} from "../../booking-summary/types/bookingSummary.types";

import type {
  MyTicketItem,
} from "../types/myTickets.types";

import {
  formatTicketCurrency,
  formatTicketDate,
  formatTicketTime,
} from "../utils/myTickets.utils";

interface TicketQRModalProps {
  item: MyTicketItem;
  onClose: () => void;
}

export default function TicketQRModal({
  item,
  onClose,
}: TicketQRModalProps) {
  const [data, setData] =
    useState<BookingSummaryData | null>(null);

  const [error, setError] = useState("");

  const [retry, setRetry] = useState(0);

  const [activeIndex, setActiveIndex] = useState(0);

  const [failedQrUrl, setFailedQrUrl] =
    useState<string | null>(null);

  const [copied, setCopied] = useState(false);

  // ==========================================
  // FETCH BOOKING DETAILS
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchDetails = async () => {
      try {
        const result = await getBookingSummary(
          item.bookingId,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (error: unknown) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load ticket details.",
          );
        }
      }
    };

    void fetchDetails();

    return () => controller.abort();
  }, [item.bookingId, retry]);

  // ==========================================
  // MODAL SCROLL LOCK
  // ==========================================

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape") {
        onClose();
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
  }, [onClose]);

  // ==========================================
  // COPY RESET
  // ==========================================

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => {
      setCopied(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [copied]);

  // ==========================================
  // TICKET DATA
  // ==========================================

  const booking = data?.booking;
  const payment = data?.payment;
  const event = data?.event;

  const tickets = booking?.tickets ?? [];

  const currentIndex = Math.min(
    activeIndex,
    Math.max(0, tickets.length - 1),
  );

  const activeTicket =
    tickets[currentIndex] ?? null;

  const qrCodeUrl =
    activeTicket?.qrCodeUrl || null;

  const isPaid =
    booking?.paymentStatus === "PAID";

  const canUseQR =
    booking?.status === "CONFIRMED" &&
    booking?.displayStatus === "UPCOMING" &&
    isPaid &&
    activeTicket?.status === "CONFIRMED" &&
    !activeTicket?.checkedInAt;

  const hasQR =
    canUseQR &&
    Boolean(qrCodeUrl) &&
    qrCodeUrl !== failedQrUrl;

  const timezone =
    event?.timezone ||
    item.timezone ||
    "Asia/Kolkata";

  const isMultiDay =
    item.eventDurationType === "MULTI_DAY";

  const image =
    event?.heroImage ||
    event?.photos?.[0]?.photoUrl ||
    item.imageUrl;

  const loading = !data && !error;

  const handleRetry = () => {
    setError("");
    setData(null);
    setRetry((previous) => previous + 1);
  };

  const handleTicketChange = (
    index: number,
  ) => {
    setFailedQrUrl(null);
    setCopied(false);
    setActiveIndex(index);
  };

  const handleCopy = async () => {
    if (!activeTicket) return;

    try {
      await navigator.clipboard.writeText(
        activeTicket.ticketId,
      );

      setCopied(true);
    } catch {
      console.error("Unable to copy ticket ID");
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 p-3 backdrop-blur-[2px] sm:p-5"
      onClick={onClose}
    >

      <section
        role="dialog"
        aria-modal="true"
        aria-label="Digital event ticket"
        onClick={(event) =>
          event.stopPropagation()
        }
        className="relative max-h-[94dvh] w-full max-w-[780px] overflow-y-auto rounded-[26px] bg-white shadow-2xl"
      >

        {/* EVENT COVER */}

        <div className="relative h-[130px] overflow-hidden bg-[#34242B] sm:h-[145px]">

          {image && (
            <img
              src={image}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close ticket"
            className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#202020]"
          >
            <X size={19} />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-4">

            <p className="text-[11px] font-medium text-white/80">
              {item.category?.icon}{" "}
              {item.category?.label}
            </p>

            <h2 className="mt-1 text-[22px] font-bold leading-tight text-white">
              {item.title}
            </h2>

          </div>

        </div>

        {loading ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">

            <Loader2
              size={30}
              className="animate-spin text-[#D43D69]"
            />

            <p className="text-[13px] text-[#908B85]">
              Loading your entry pass...
            </p>

          </div>
        ) : error ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 p-6 text-center">

            <AlertCircle
              size={32}
              className="text-[#D43D69]"
            />

            <p className="text-[14px] text-[#706B66]">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="cursor-pointer rounded-full bg-[#202020] px-6 py-3 text-[13px] font-bold text-white"
            >
              Try again
            </button>

          </div>
        ) : (
          <>

            {/* TWO COLUMN TICKET LAYOUT */}

            <div className="grid gap-4 p-4 sm:grid-cols-[1fr_1fr] sm:p-5">

              {/* LEFT: EVENT DETAILS */}

              <div className="flex min-w-0 flex-col gap-4">

                <div className="flex items-center justify-between">

                  <h3 className="text-[16px] font-bold text-[#202020]">
                    Event details
                  </h3>

                  {booking?.status === "CONFIRMED" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E5F7EC] px-2.5 py-1 text-[10px] font-bold text-[#16A05A]">
                      <CheckCircle2 size={12} />
                      Confirmed
                    </span>
                  )}

                </div>

                {/* DATE AND TIME */}

                <div className="flex items-start gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F0EB] text-[#D43D69]">
                    <CalendarDays size={19} />
                  </div>

                  <div>

                    <p className="text-[11px] text-[#908B85]">
                      Date & time
                    </p>

                    <p className="text-[13px] font-bold text-[#202020]">

                      {formatTicketDate(
                        event?.startDateTime ||
                          item.startDateTime,
                        timezone,
                      )}

                      {isMultiDay
                        ? ` – ${formatTicketDate(
                            event?.endDateTime ||
                              item.endDateTime,
                            timezone,
                          )}`
                        : ""}

                    </p>

                    <p className="mt-0.5 text-[12px] text-[#706B66]">

                      {formatTicketTime(
                        event?.startDateTime ||
                          item.startDateTime,
                        timezone,
                      )}

                    </p>

                  </div>

                </div>

                {/* LOCATION */}

                <div className="flex items-start gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F0EB] text-[#D43D69]">
                    <MapPin size={19} />
                  </div>

                  <div className="min-w-0">

                    <p className="text-[11px] text-[#908B85]">
                      {isMultiDay
                        ? "Pickup location"
                        : "Venue"}
                    </p>

                    <p className="text-[13px] font-bold text-[#202020]">
                      {item.location?.name ||
                        event?.venueName ||
                        "Location unavailable"}
                    </p>

                    <p className="mt-0.5 break-words text-[12px] text-[#908B85]">
                      {item.location?.address ||
                        event?.fullAddress}
                    </p>

                  </div>

                </div>

                {/* ENTRY TIME */}

                {event?.gateOpensAt && (
                  <div className="flex items-start gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F0EB] text-[#D43D69]">
                      <Clock3 size={19} />
                    </div>

                    <div>

                      <p className="text-[11px] text-[#908B85]">
                        Entry
                      </p>

                      <p className="text-[13px] font-bold text-[#202020]">
                        Gate opens{" "}
                        {formatTicketDate(
                          event.gateOpensAt,
                          timezone,
                        )}
                        {" · "}
                        {formatTicketTime(
                          event.gateOpensAt,
                          timezone,
                        )}
                      </p>

                    </div>

                  </div>
                )}

                {/* BOOKING NUMBER */}

                <div className="mt-auto rounded-xl border border-dashed border-[#E5DED8] p-3">

                  <p className="text-[10px] font-semibold uppercase text-[#908B85]">
                    Booking reference
                  </p>

                  <p className="mt-1 break-all text-[12px] font-bold text-[#202020]">
                    {booking?.bookingNumber}
                  </p>

                </div>

              </div>

              {/* RIGHT: QR CODE */}

              <div className="flex flex-col items-center justify-center rounded-[20px] border border-[#EEE8E3] bg-[#FAF8F6] p-3">

                <div className="mb-2 flex items-center gap-2">

                  <QrCode
                    size={17}
                    className="text-[#D43D69]"
                  />

                  <h3 className="text-[14px] font-bold text-[#202020]">
                    Digital entry pass
                  </h3>

                </div>

                <div className="rounded-[16px] border border-[#EEE8E3] bg-white p-3">

                  {hasQR && qrCodeUrl ? (
                    <img
                      src={qrCodeUrl}
                      alt="Event entry QR code"
                      onError={() =>
                        setFailedQrUrl(qrCodeUrl)
                      }
                      className="h-[175px] w-[175px] object-contain sm:h-[185px] sm:w-[185px]"
                    />
                  ) : (
                    <div className="flex h-[175px] w-[175px] flex-col items-center justify-center gap-2 sm:h-[185px] sm:w-[185px]">

                      <QrCode
                        size={58}
                        strokeWidth={1}
                        className="text-[#C8C0BA]"
                      />

                      <p className="px-2 text-center text-[11px] font-medium text-[#908B85]">

                        {!canUseQR
                          ? "Entry pass inactive"
                          : "QR code unavailable"}

                      </p>

                    </div>
                  )}

                </div>

                {activeTicket && (
                  <div className="mt-2 flex w-full items-center justify-center gap-2">

                    <p className="min-w-0 break-all text-center text-[11px] font-bold text-[#202020]">
                      {activeTicket.ticketId}
                    </p>

                    <button
                      type="button"
                      aria-label="Copy ticket ID"
                      onClick={handleCopy}
                      className="shrink-0 cursor-pointer text-[#D43D69]"
                    >
                      {copied ? (
                        <Check size={14} />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>

                  </div>
                )}

                <p className="mt-1 text-center text-[11px] text-[#908B85]">
                  {hasQR
                    ? "Show this QR at the entry desk"
                    : "No active entry QR available"}
                </p>

                {/* MULTIPLE TICKETS */}

                {tickets.length > 1 && (
                  <div className="mt-3 flex w-full items-center justify-between gap-2">

                    <button
                      type="button"
                      disabled={currentIndex === 0}
                      onClick={() =>
                        handleTicketChange(
                          currentIndex - 1,
                        )
                      }
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-[#202020] disabled:opacity-30"
                      aria-label="Previous ticket"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <span className="text-[12px] font-bold text-[#706B66]">
                      Ticket {currentIndex + 1} of{" "}
                      {tickets.length}
                    </span>

                    <button
                      type="button"
                      disabled={
                        currentIndex ===
                        tickets.length - 1
                      }
                      onClick={() =>
                        handleTicketChange(
                          currentIndex + 1,
                        )
                      }
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-[#202020] disabled:opacity-30"
                      aria-label="Next ticket"
                    >
                      <ChevronRight size={18} />
                    </button>

                  </div>
                )}

              </div>

            </div>

            {/* PERFORATION */}

            <div className="relative mx-4 border-t border-dashed border-[#E5DED8]">

              <div className="absolute -left-7 -top-3 h-6 w-6 rounded-full bg-[#777371]" />

              <div className="absolute -right-7 -top-3 h-6 w-6 rounded-full bg-[#777371]" />

            </div>

            {/* GUEST DETAILS */}

            <div className="px-4 pt-3 sm:px-5">

              <p className="text-[10px] font-bold uppercase tracking-wider text-[#908B85]">
                Guests
              </p>

              <div className="mt-2 flex items-center justify-between gap-2">

                <div className="flex items-center gap-2">

                  <Ticket
                    size={17}
                    className="text-[#D43D69]"
                  />

                  <p className="text-[13px] font-bold text-[#202020]">

                    {activeTicket?.guestCount ?? 0}{" "}
                    guest(s) ·{" "}
                    {activeTicket?.ticketType || "Ticket"}

                  </p>

                </div>

                <span className="text-[11px] font-medium text-[#908B85]">
                  Ticket {currentIndex + 1}
                </span>

              </div>

              {activeTicket?.guests?.length === 0 && (
                <p className="mt-1 text-[11px] text-[#908B85]">
                  Guest names not available.
                </p>
              )}

            </div>

            {/* PAYMENT INFORMATION */}

            <div className="grid grid-cols-3 gap-2 p-4 sm:px-5">

              <div className="rounded-xl bg-[#F3F0EB] p-3 text-center">

                <p className="text-[10px] font-medium text-[#908B85]">
                  Tickets
                </p>

                <p className="mt-1 text-[15px] font-bold text-[#202020]">
                  {booking?.ticketCount ?? 0}
                </p>

              </div>

              <div className="rounded-xl bg-[#F3F0EB] p-3 text-center">

                <p className="text-[10px] font-medium text-[#908B85]">
                  Paid
                </p>

                <p className="mt-1 text-[14px] font-bold text-[#202020]">

                  {formatTicketCurrency(
                    booking?.paidAmount ?? 0,
                    booking?.currency || "INR",
                  )}

                </p>

              </div>

              <div className="rounded-xl bg-[#F3F0EB] p-3 text-center">

                <p className="text-[10px] font-medium text-[#908B85]">
                  Payment
                </p>

                <p className="mt-1 text-[13px] font-bold uppercase text-[#202020]">
                  {payment?.paidVia ||
                    (isPaid ? "Paid" : "Pending")}
                </p>

              </div>

            </div>

            {/* FOOTER ACTIONS */}

            <div className="grid grid-cols-2 gap-2 px-4 pb-4 sm:px-5 sm:pb-5">

              <Link
                href={`/events/booking-summary/${encodeURIComponent(item.bookingId)}`}
                className="flex min-h-[44px] items-center justify-center rounded-full bg-[#F3F0EB] px-3 text-[13px] font-bold text-[#202020]"
              >
                Booking details
              </Link>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer rounded-full bg-[#202020] px-3 text-[13px] font-bold text-white transition hover:bg-[#363636]"
              >
                Done
              </button>

            </div>

          </>
        )}

      </section>

    </div>,
    document.body,
  );
}