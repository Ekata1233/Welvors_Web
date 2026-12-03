
"use client";

import { useState } from "react";
import { Check, UserRound } from "lucide-react";

import type {
  EventSectionProps,
  EventJoiningUser,
  EventBookingTicketType,
} from "../types/event-details.types";

// ======================================================
// TICKET CATEGORY STYLES
// ======================================================

const TICKET_CATEGORY_STYLES: Record<
  EventBookingTicketType,
  {
    icon: string;
    background: string;
    label: string;
  }
> = {
  WOMEN: {
    icon: "👩",
    background: "bg-[#FDE5EC]",
    label: "Women",
  },

  MEN: {
    icon: "👨",
    background: "bg-[#E7EEFF]",
    label: "Men",
  },

  OTHER: {
    icon: "👤",
    background: "bg-[#F0E8FC]",
    label: "Other",
  },

  COUPLE: {
    icon: "💑",
    background: "bg-[#FCE5ED]",
    label: "Couples",
  },
};

// ======================================================
// PARTICIPANT AVATAR
// ======================================================

function ParticipantAvatar({
  participant,
}: {
  participant: EventJoiningUser;
}) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const participantName =
    participant.fullName?.trim() || "Participant";

  const hasPhoto =
    Boolean(participant.photoUrl) &&
    failedImage !== participant.photoUrl;

  return (
    <div
      className="relative shrink-0"
      title={participantName}
    >

      {/* ================= PROFILE IMAGE ================= */}

      <div className="relative flex h-[44px] w-[44px] items-center justify-center overflow-hidden rounded-full border border-[#F3B7C7] bg-[#F4F1ED] p-[2px]">

        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full">

          {hasPhoto && participant.photoUrl ? (
            <img
              src={participant.photoUrl}
              alt={participantName}
              loading="lazy"
              onError={() =>
                setFailedImage(participant.photoUrl)
              }
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound
              size={22}
              className="text-[#B0AAA5]"
            />
          )}

        </div>

      </div>

      {/* ================= VERIFICATION BADGE ================= */}

      {participant.isGovernmentIdVerified && (
        <div
          title="Government ID verified"
          aria-label="Government ID verified"
          className="absolute right-0 bottom-0 z-10 flex h-[14px] w-[14px] items-center justify-center rounded-full border-[1.5px] border-white bg-[#338AFF]"
        >

          <Check
            size={9}
            strokeWidth={3}
            className="text-white"
          />

        </div>
      )}

    </div>
  );
}

// ======================================================
// MAIN EVENT PARTICIPANTS COMPONENT
// ======================================================

export default function EventParticipants({
  event,
}: EventSectionProps) {

  // ====================================================
  // STEP 1 - GET API DATA
  // ====================================================

  const bookingSummary = event.bookingSummary;

  const whosJoining = event.whosJoining;

  // ====================================================
  // STEP 2 - GET DYNAMIC PARTICIPANTS
  // ====================================================

  const participants = Array.from(
    new Map(
      (whosJoining?.users ?? []).map((user) => [
        user.userId,
        user,
      ]),
    ).values(),
  );

  // ====================================================
  // STEP 3 - TOTAL BOOKED USERS
  // ====================================================

  const totalGoing =
    whosJoining?.totalBookedUsers ??
    bookingSummary?.totalBookedUsers ??
    participants.length;

  // ====================================================
  // STEP 4 - VISIBLE PARTICIPANTS
  // ====================================================

  const visibleParticipants =
    participants.slice(0, 12);

  const remainingParticipants = Math.max(
    0,
    totalGoing - visibleParticipants.length,
  );

  // ====================================================
  // STEP 5 - FILTER ALLOWED TICKET CATEGORIES
  //
  // HIDE:
  // - NULL CAPACITY
  // - ZERO CAPACITY
  // - NOT ALLOWED TICKET TYPE
  //
  // SHOW:
  // - MEN
  // - WOMEN
  // - OTHER
  // - COUPLE
  // ====================================================

  const seatAvailability = (
    bookingSummary?.ticketAvailability ?? []
  ).filter(
    (seat) =>
      seat.isAllowed === true &&
      seat.capacity != null &&
      seat.capacity > 0 &&
      seat.status !== "NOT_ALLOWED",
  );

  // ====================================================
  // STEP 6 - BOOKING STATUS
  // ====================================================

  const isBookingOpen =
    bookingSummary?.isBookingOpen ?? false;

  // ====================================================
  // STEP 7 - VERIFICATION STATUS
  // ====================================================

  const hasVerifiedParticipants =
    visibleParticipants.some(
      (participant) =>
        participant.isGovernmentIdVerified,
    );

  // ====================================================
  // STEP 8 - SECTION VISIBILITY
  // ====================================================

  const hasParticipants =
    visibleParticipants.length > 0 ||
    remainingParticipants > 0;

  const hasSeatAvailability =
    seatAvailability.length > 0;

  // Hide entire section when no data exists.

  if (!hasParticipants && !hasSeatAvailability) {
    return null;
  }

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      <div className="mb-[14px]">

        <h2 className="text-[20px] leading-[26px] font-bold text-[#202020]">

          Who&apos;s Joining? 👀

        </h2>

        {/* DYNAMIC PARTICIPANT COUNT */}

        {totalGoing > 0 && (
          <p className="mt-1 text-[13px] leading-[18px] text-[#908B85]">

            {totalGoing}{" "}

            {totalGoing === 1
              ? "person"
              : "people"}{" "}

            joining

            {hasVerifiedParticipants &&
              " · Blue check = ID verified"}

          </p>
        )}

      </div>

      {/* ================= PARTICIPANT AVATARS ================= */}

      {hasParticipants && (
        <div className="flex w-full flex-wrap items-center gap-[5px]">

          {visibleParticipants.map((participant) => (
            <ParticipantAvatar
              key={participant.userId}
              participant={participant}
            />
          ))}

          {/* ================= REMAINING PARTICIPANTS ================= */}

          {remainingParticipants > 0 && (
            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[#F3B7C7] bg-white p-[2px]">

              <div className="flex h-full w-full items-center justify-center rounded-full bg-linear-to-br from-[#EE5A82] to-[#C5345D] text-[13px] font-bold text-white">

                +{remainingParticipants}

              </div>

            </div>
          )}

        </div>
      )}

      {/* ================= SEAT AVAILABILITY CARD ================= */}

      {hasSeatAvailability && (
        <div className="mt-4 rounded-[28px] border border-[#EAE6E2] bg-white p-[18px] shadow-[0_5px_18px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.03)]">

          {/* ================= CARD HEADING ================= */}

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

            <span className="text-[12px] font-semibold text-[#908B85] sm:text-[13px]">

              Seat availability

            </span>

            {/* TOTAL AVAILABLE SEATS */}

            {bookingSummary?.totalAvailableSeats != null &&
              isBookingOpen && (
                <span className="text-[12px] font-bold text-[#202020]">

                  {bookingSummary.totalAvailableSeats}{" "}

                  {bookingSummary.totalAvailableSeats === 1
                    ? "seat"
                    : "seats"}{" "}

                  available

                </span>
              )}

            {/* BOOKING CLOSED */}

            {!isBookingOpen && (
              <span className="rounded-full bg-[#F1EFEC] px-[10px] py-[5px] text-[11px] font-bold text-[#908B85]">

                Booking closed

              </span>
            )}

          </div>

          {/* ================= TICKET CATEGORY SEATS ================= */}

          <div className="space-y-3">

            {seatAvailability.map((seat) => {

              // ========================================
              // CATEGORY STYLE
              // ========================================

              const categoryStyle =
                TICKET_CATEGORY_STYLES[
                  seat.ticketType
                ] ??
                TICKET_CATEGORY_STYLES.OTHER;

              // ========================================
              // AVAILABLE SEATS
              // ========================================

              const seatsLeft = Math.max(
                0,
                seat.availableSeats ??
                  seat.remainingSeats ??
                  0,
              );

              // ========================================
              // AVAILABLE TICKETS
              // ========================================

              const ticketsLeft = Math.max(
                0,
                seat.availableTickets ??
                  seat.remainingTickets ??
                  0,
              );

              // ========================================
              // TICKET CATEGORY STATUS
              // ========================================

              const isCouple =
                seat.ticketType === "COUPLE";

              const isClosed =
                !isBookingOpen ||
                seat.status === "CLOSED" ||
                seat.status === "BOOKING_CLOSED";

              const isFull =
                seatsLeft === 0 ||
                ticketsLeft === 0 ||
                seat.status === "FULL" ||
                seat.status === "SOLD_OUT";

              const canJoinWaitlist =
                !isClosed &&
                seat.isWaitlistEnabled &&
                seat.canJoinWaitlist;

              // ========================================
              // DYNAMIC STATUS BADGE
              // ========================================

              const statusLabel = isClosed
                ? "Closed"
                : canJoinWaitlist
                  ? "Waitlist"
                  : isFull
                    ? "Full"
                    : "Open";

              const statusClass = isClosed
                ? "bg-[#F1EFEC] text-[#908B85]"
                : isFull || canJoinWaitlist
                  ? "bg-[#FFF0DC] text-[#B9610B]"
                  : "bg-[#E5F6EE] text-[#148344]";

              // ========================================
              // DYNAMIC AVAILABILITY LABEL
              // ========================================

              const availabilityLabel = isClosed
                ? "Booking closed"
                : isFull
                  ? seat.waitlistCount > 0
                    ? `${seat.waitlistCount} on waitlist`
                    : "No seats left"
                  : seat.availabilityLabel ||
                    (
                      isCouple
                        ? `${ticketsLeft} ${
                            ticketsLeft === 1
                              ? "couple"
                              : "couples"
                          } left`
                        : `${seatsLeft} ${
                            seatsLeft === 1
                              ? "seat"
                              : "seats"
                          } left`
                    );

              return (
                <div
                  key={seat.ticketType}
                  className="flex min-h-[36px] min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-2"
                >

                  {/* ================= LEFT SIDE ================= */}

                  <div className="flex min-w-0 flex-1 items-center gap-3">

                    {/* DYNAMIC CATEGORY ICON */}

                    <div
                      className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[12px] text-[18px] ${categoryStyle.background}`}
                    >

                      {seat.icon ||
                        categoryStyle.icon}

                    </div>

                    {/* CATEGORY NAME & BOOKED SEATS */}

                    <span className="text-[12px] font-bold text-[#202020] sm:text-[14px]">

                      {seat.label ||
                        categoryStyle.label}

                      {" · "}

                      {seat.displayLabel ||
                        `${seat.bookedTickets ?? 0}/${seat.capacity}`}

                    </span>

                  </div>

                  {/* ================= RIGHT SIDE ================= */}

                  <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                    {/* DYNAMIC SEAT STATUS */}

                    <span className="text-[12px] font-semibold whitespace-nowrap text-[#202020] sm:text-[13px]">

                      {availabilityLabel}

                    </span>

                    {/* DYNAMIC STATUS BADGE */}

                    <span
                      className={`rounded-full px-[10px] py-[5px] text-[11px] leading-[15px] font-bold ${statusClass}`}
                    >

                      {statusLabel}

                    </span>

                  </div>

                </div>
              );
            })}

          </div>

          {/* ================= GENDER BALANCE INFORMATION ================= */}

          {bookingSummary?.balanceNote?.trim() && (
            <div className="mt-3 flex items-center gap-2 rounded-[15px] border border-[#F8D9AD] bg-[#FDF7EB] px-3 py-[10px]">

              <span className="shrink-0 text-[14px]">

                ⚖️

              </span>

              <p className="text-[12px] leading-[18px] text-[#383431] sm:text-[13px]">

                {bookingSummary.balanceNote}

              </p>

            </div>
          )}

        </div>
      )}

    </section>
  );
}
