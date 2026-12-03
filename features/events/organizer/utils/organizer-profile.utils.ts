
// ======================================================
// FORMAT PRICE
// ======================================================

export const formatOrganizerPrice = (
  amount: number,
  currency = "INR",
): string => {

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(amount);
};

// ======================================================
// FORMAT STATISTICS
// ======================================================

export const formatOrganizerCount = (
  value: number,
): string => {

  return new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
};

// ======================================================
// FORMAT DATE
// ======================================================

export const formatOrganizerDate = (
  value: string | null,
  timezone = "Asia/Kolkata",
): string => {

  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: timezone,
  }).format(date);
};

// ======================================================
// FORMAT TRIP DATE RANGE
// ======================================================

export const formatOrganizerDateRange = (
  startDateTime: string,
  endDateTime: string,
  timezone = "Asia/Kolkata",
): string => {

  const start = formatOrganizerDate(
    startDateTime,
    timezone,
  );

  const end = formatOrganizerDate(
    endDateTime,
    timezone,
  );

  if (!start) return end;

  if (!end || start === end) {
    return start;
  }

  const [startDay, startMonth] =
    start.split(" ");

  const [endDay, endMonth] =
    end.split(" ");

  if (startMonth === endMonth) {
    return `${startDay}–${endDay} ${endMonth}`;
  }

  return `${start} – ${end}`;
};

// ======================================================
// FORMAT TIME
// ======================================================

export const formatOrganizerTime = (
  value: string,
  timezone = "Asia/Kolkata",
): string => {

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: timezone,
  }).format(date).toUpperCase();
};

// ======================================================
// FORMAT ENUM LABEL
// ======================================================

export const formatOrganizerLabel = (
  value: string | null | undefined,
): string => {

  if (!value) return "";

  return value
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) =>
      char.toUpperCase(),
    );
};

// ======================================================
// VALIDATE EXTERNAL LINKS
// ======================================================

export const getSafeExternalUrl = (
  value: string | null | undefined,
): string | null => {

  if (!value) return null;

  try {
    const url = new URL(value);

    if (
      url.protocol === "https:" ||
      url.protocol === "http:"
    ) {
      return url.href;
    }

    return null;

  } catch {
    return null;
  }
};
