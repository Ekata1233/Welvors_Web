export const formatCurrency = (
  amount: number,
  currency = "INR",
) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatBookingDate = (
  value: string | null,
  timezone = "Asia/Kolkata",
) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: timezone,
  }).format(date);
};

export const formatBookingTime = (
  value: string | null,
  timezone = "Asia/Kolkata",
) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: timezone,
  }).format(date).toUpperCase();
};

export const getTicketLabel = (
  ticketType: string,
) => {
  switch (ticketType) {
    case "MEN":
      return "Men ticket";

    case "WOMEN":
      return "Women ticket";

    case "COUPLE":
      return "Couple ticket";

    case "OTHER":
      return "Other ticket";

    default:
      return "Event ticket";
  }
};

export const getTicketIcon = (
  ticketType: string,
) => {
  switch (ticketType) {
    case "MEN":
      return "👨";

    case "WOMEN":
      return "👩";

    case "COUPLE":
      return "👫";

    default:
      return "🎟️";
  }
};