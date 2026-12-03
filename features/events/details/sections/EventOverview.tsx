
import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventOverviewData,
} from "../utils/event-details.mapper";

// ======================================================
// EVENT OVERVIEW COMPONENT
// ======================================================

export default function EventOverview({
  event,
}: EventSectionProps) {
  // ====================================================
  // GET OVERVIEW DATA FROM COMMON MAPPER
  // ====================================================

  const overview = mapEventOverviewData(event);

  return (
    <section className="w-full space-y-3">

      {/* ================= EVENT OVERVIEW ================= */}

      <div className="grid grid-cols-2 overflow-hidden rounded-[24px] border border-[#EAE6E2] bg-white shadow-[0_5px_18px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03)]">

        {/* ================= EVENT DATE ================= */}

        <div className="flex min-w-0 items-center gap-3 border-r border-b border-[#EAE6E2] p-3 md:p-4">

          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#FFE4EB] text-[20px] md:h-[48px] md:w-[48px]">
            🗓️
          </div>

          <div className="min-w-0">

            <h3 className="text-[13px] leading-[20px] font-bold text-[#202020] md:text-[16px]">
              {overview.date || "Date unavailable"}
            </h3>

            {overview.dateSubtitle && (
              <p className="text-[11px] leading-[18px] font-medium text-[#908B85] md:text-[14px]">
                {overview.dateSubtitle}
              </p>
            )}

          </div>

        </div>

        {/* ================= EVENT TIME ================= */}

        <div className="flex min-w-0 items-center gap-3 border-b border-[#EAE6E2] p-3 md:p-4">

          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#FFE4EB] text-[20px] md:h-[48px] md:w-[48px]">
            ⏰
          </div>

          <div className="min-w-0">

            <h3 className="text-[13px] leading-[20px] font-bold text-[#202020] md:text-[16px]">
              {overview.time || "Time unavailable"}
            </h3>

            {overview.duration && (
              <p className="text-[11px] leading-[18px] font-medium text-[#908B85] md:text-[14px]">
                {overview.duration}
              </p>
            )}

          </div>

        </div>

        {/* ================= EVENT LOCATION ================= */}

        <div className="flex min-w-0 items-center gap-3 border-r border-[#EAE6E2] p-3 md:p-4">

          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#FFE4EB] text-[20px] md:h-[48px] md:w-[48px]">
            📍
          </div>

          <div className="min-w-0">

            {/* Venue Name */}

            <h3 className="text-[13px] leading-[20px] font-bold text-[#202020] md:text-[16px]">
              {overview.venueName || "Venue unavailable"}
            </h3>

            {/* Full Address */}

            {overview.fullAddress && (
              <p className="text-[11px] leading-[18px] font-medium text-[#908B85] md:text-[14px]">
                {overview.fullAddress}
              </p>
            )}

            {/* Google Maps Link */}

            {overview.googleMapsLink && (
              <a
                href={overview.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] leading-[18px] font-semibold text-[#D93665] transition hover:underline md:text-[14px]"
              >
                Tap for map ↗
              </a>
            )}

          </div>

        </div>

        {/* ================= EVENT CAPACITY ================= */}

        <div className="flex min-w-0 items-center gap-3 p-3 md:p-4">

          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#FFE4EB] text-[20px] md:h-[48px] md:w-[48px]">
            👥
          </div>

          <div className="min-w-0">

            {/* Total Capacity */}

            <h3 className="text-[13px] leading-[20px] font-bold text-[#202020] md:text-[16px]">
              {overview.totalCapacity !== null
                ? `${overview.totalCapacity} Total Capacity`
                : "Event Capacity"}
            </h3>

            {/* Men, Women, Other and Couple Capacity */}

            {overview.capacitySubtitle && (
              <p className="text-[11px] leading-[18px] font-medium text-[#908B85] md:text-[14px]">
                {overview.capacitySubtitle}
              </p>
            )}

          </div>

        </div>

      </div>

      {/* ================= TRENDING BANNER ================= */}
      {/* Kept unchanged for now.
          Integrate when trending data is available. */}

      <div className="flex min-h-[72px] w-full items-center justify-between gap-2 rounded-[22px] border border-[#FFD9B5] bg-linear-to-r from-[#FFF3E6] to-white px-3 py-3 md:px-4">

        {/* Trending Details */}

        <div className="flex min-w-0 items-center gap-3">

          {/* Fire Icon */}

          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-white text-[21px] shadow-[0_4px_12px_rgba(234,145,54,0.12)]">
            🔥
          </div>

          {/* Content */}

          <div className="min-w-0">

            <h3 className="text-[13px] leading-[20px] font-bold text-[#202020] md:text-[16px]">
              Trending in Pune
            </h3>

            <p className="text-[11px] leading-[18px] font-normal text-[#908B85] md:text-[14px]">
              One of the most-saved events this week
            </p>

          </div>

        </div>

        {/* Save Count */}

        <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#FFE5CF] px-3 py-[5px] text-[11px] leading-none font-bold whitespace-nowrap text-[#C75B0B] md:text-[13px]">
          148 saves
        </span>

      </div>

    </section>
  );
}
