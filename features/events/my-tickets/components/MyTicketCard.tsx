"use client";

import Link from "next/link";

import {
  MapPin,
  Ticket,
  QrCode,
} from "lucide-react";

import type {
  MyTicketItem,
  MyTicketsTab,
} from "../types/myTickets.types";

import {
  formatTicketCurrency,
  getTicketDateLabel,
  getBookingStatusLabel,
} from "../utils/myTickets.utils";

interface MyTicketCardProps {
  item: MyTicketItem;
  tab: MyTicketsTab;
  onShowQR: (item: MyTicketItem) => void;
}

export default function MyTicketCard({
  item,
  tab,
  onShowQR,
}: MyTicketCardProps) {
  const isConfirmed = item.status === "CONFIRMED";

  const isCancelled = item.status === "CANCELLED";

  const canShowQR =
    tab === "upcoming" && isConfirmed;

  const statusClass = isConfirmed
    ? "bg-[#E5F7EC] text-[#16A05A]"
    : isCancelled
      ? "bg-[#FDECE9] text-[#D43D36]"
      : "bg-[#FFF2DB] text-[#B7791F]";

  return (
    <article className="overflow-hidden rounded-[24px] border border-[#EEEAE5] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.06)]">

      {/* Ticket information */}

      <div className="flex items-start gap-3 p-4">

        <div className="h-[85px] w-[85px] shrink-0 overflow-hidden rounded-[16px] bg-[#F3EEEB] sm:h-[95px] sm:w-[95px]">

          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#D43D69]">
              <Ticket size={30} />
            </div>
          )}

        </div>

        <div className="min-w-0 flex-1">

          <div className="flex flex-wrap items-start justify-between gap-2">

            <p className="text-[12px] font-semibold text-[#908B85]">
              {getTicketDateLabel(item)}
            </p>

            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${statusClass}`}
            >
              {getBookingStatusLabel(item.status)}
            </span>

          </div>

          <h2 className="mt-1 text-[17px] font-bold leading-tight text-[#202020] sm:text-[19px]">
            {item.title}
          </h2>

          {item.location && (
            <div className="mt-1.5 flex items-start gap-1.5">

              <MapPin
                size={14}
                className="mt-0.5 shrink-0 text-[#EE4D78]"
              />

              <p className="text-[13px] text-[#908B85]">

                {item.location.type === "pickup"
                  ? "Pickup · "
                  : ""}

                {item.location.name ||
                  item.location.address ||
                  "Location unavailable"}

              </p>

            </div>
          )}

          <p className="mt-1 text-[13px] text-[#908B85]">

            {item.ticketCount}{" "}

            {item.ticketCount === 1
              ? "ticket"
              : "tickets"}

            {" · "}

            {formatTicketCurrency(
              item.paidAmount,
              item.currency,
            )}

          </p>

        </div>

      </div>

      {/* Ticket perforation */}

      <div className="relative mx-4 border-t border-dashed border-[#E4DED8]">

        <div className="absolute -left-7 -top-3 h-6 w-6 rounded-full bg-[#F5F3EF]" />

        <div className="absolute -right-7 -top-3 h-6 w-6 rounded-full bg-[#F5F3EF]" />

      </div>

      {/* Actions */}

      <div className="flex items-center gap-3 p-4">

        {canShowQR ? (
          <button
            type="button"
            onClick={() => onShowQR(item)}
            className="flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#202020] px-4 text-[14px] font-bold text-white transition hover:bg-[#363636]"
          >
            <QrCode size={17} />
            Show entry QR
          </button>
        ) : (
          <Link
            href={`/events/booking-summary/${encodeURIComponent(item.bookingId)}`}
            className="flex min-h-[46px] flex-1 items-center justify-center rounded-full bg-[#202020] px-4 text-[14px] font-bold text-white"
          >
            View booking details
          </Link>
        )}

        {canShowQR && (
          <Link
            href={`/events/booking-summary/${encodeURIComponent(item.bookingId)}`}
            className="flex min-h-[46px] items-center justify-center rounded-full bg-[#F3F0EB] px-5 text-[13px] font-bold text-[#706B66] transition hover:bg-[#EAE5DF]"
          >
            Details
          </Link>
        )}

      </div>

    </article>
  );
}