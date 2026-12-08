import type { MyTicketItem } from "../types/myTickets.types";

export const formatTicketCurrency = (
  amount: number,
  currency = "INR",
) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));
};

export const formatTicketDate = (
  date: string,
  timezone = "Asia/Kolkata",
) => {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: timezone,
  }).format(value);
};

export const formatTicketTime = (
  date: string,
  timezone = "Asia/Kolkata",
) => {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "";

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: timezone,
  }).format(value);
};

export const getTicketDateLabel = (
  ticket: MyTicketItem,
) => {
  const timezone = ticket.timezone || "Asia/Kolkata";

  const start = formatTicketDate(
    ticket.startDateTime,
    timezone,
  );

  if (ticket.eventDurationType === "MULTI_DAY") {
    const end = formatTicketDate(
      ticket.endDateTime,
      timezone,
    );

    return `${start} – ${end}`;
  }

  return `${start} · ${formatTicketTime(
    ticket.startDateTime,
    timezone,
  )}`;
};

export const getBookingStatusLabel = (
  status: string,
) => {
  return status
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};