
import type {
  OrganizerStatisticsData,
} from "../types/organizer-profile.types";

import {
  formatOrganizerCount,
} from "../utils/organizer-profile.utils";

type OrganizerStatisticsProps = {
  statistics: OrganizerStatisticsData | null;
};

export default function OrganizerStatistics({
  statistics,
}: OrganizerStatisticsProps) {

  if (!statistics) return null;

  const items = [
    {
      label: "Trips",
      value:
        statistics.totalTrips != null
          ? formatOrganizerCount(
              statistics.totalTrips,
            )
          : null,
    },
    {
      label: "Rating",
      value:
        statistics.averageRating != null
          ? `${statistics.averageRating.toFixed(1)}★`
          : null,
    },
    {
      label: "Travellers",
      value:
        statistics.totalTravellers != null
          ? formatOrganizerCount(
              statistics.totalTravellers,
            )
          : null,
    },
    {
      label: "On Welvors",
      value:
        statistics.yearsOnWelvors != null
          ? `${statistics.yearsOnWelvors} ${
              statistics.yearsOnWelvors === 1
                ? "yr"
                : "yrs"
            }`
          : null,
    },
  ].filter((item) => item.value !== null);

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Organizer statistics"
      className="flex w-full overflow-hidden rounded-[22px] border border-[#EAE6E2] bg-white sm:rounded-[25px]"
    >

      {items.map((item, index) => (
        <div
          key={item.label}
          className={`flex min-w-0 flex-1 flex-col items-center justify-center px-1.5 py-4 text-center sm:px-4 sm:py-5 ${
            index !== 0
              ? "border-l border-[#EAE6E2]"
              : ""
          }`}
        >

          <span className="text-[19px] leading-tight font-extrabold tabular-nums text-[#202020] sm:text-[25px] lg:text-[29px]">

            {item.value}

          </span>

          <span className="mt-2 text-[10px] leading-[15px] font-semibold text-[#908B85] sm:text-[13px]">

            {item.label}

          </span>

        </div>
      ))}

    </section>
  );
}
