
import {
  ShieldCheck,
  Siren,
  MapPin,
  Flag,
  Headset,
} from "lucide-react";

import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventSafetyData,
} from "../utils/event-details.mapper";

// ======================================================
// STATIC SAFETY ACTIONS
// ======================================================

const SAFETY_ACTIONS = [
  {
    id: "SOS",
    title: "SOS",
    icon: Siren,
  },
  {
    id: "SHARE_LOCATION",
    title: "Share live location",
    icon: MapPin,
  },
  {
    id: "REPORT",
    title: "Report",
    icon: Flag,
  },
  {
    id: "SUPPORT",
    title: "Support",
    icon: Headset,
  },
] as const;

// ======================================================
// EVENT SAFETY COMPONENT
// ======================================================

export default function EventSafety({
  event,
}: EventSectionProps) {

  // ================= DYNAMIC SAFETY DATA =================

  const {
    items,
    totalMeasures,
  } = mapEventSafetyData(event);

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      <h2 className="mb-[14px] text-[20px] leading-[26px] font-bold text-[#202020]">

        Your Safety Matters 🛡️

      </h2>

      {/* ================= MAIN SAFETY CARD ================= */}

      <div className="rounded-[22px] border border-[#EAE6E2] bg-white p-[14px] shadow-[0_3px_12px_rgba(0,0,0,0.04)] sm:p-4">

        {items.length > 0 && (
          <>

            {/* ================= SAFETY HEADER ================= */}

            <div className="mb-[14px] flex items-center justify-between gap-3">

              <div className="min-w-0 flex-1">

                <h3 className="text-[15px] leading-[21px] font-bold text-[#202020] sm:text-[16px]">

                  Safety measures

                </h3>

                <p className="mt-[3px] text-[12px] leading-[18px] text-[#908B85] sm:text-[13px]">

                  Safety arrangements listed by your event organiser.

                </p>

              </div>

              {/* Dynamic Safety Count */}

              <span className="shrink-0 rounded-full bg-[#EAF7EF] px-[10px] py-[5px] text-[11px] font-semibold whitespace-nowrap text-[#287448] sm:text-[12px]">

                {totalMeasures}{" "}

                {totalMeasures === 1
                  ? "measure"
                  : "measures"}

              </span>

            </div>

            {/* ================= DYNAMIC SAFETY GRID ================= */}

            <div className="grid grid-cols-2 gap-[8px] sm:gap-[10px]">

              {items.map((item) => (
                <article
                  key={item.id}
                  className="group flex min-h-[52px] min-w-0 items-center gap-[10px] rounded-[13px] border border-[#E2EBE4] bg-[#F4F8F5] px-3 py-[10px] transition-all duration-300 hover:border-[#B9D9C4] hover:bg-[#EAF7EF] sm:min-h-[56px] sm:px-[14px]"
                >

                  {/* Common Safety Icon */}

                  <ShieldCheck
                    size={20}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0 text-[#228B54] transition-transform duration-300 group-hover:scale-110"
                  />

                  {/* Dynamic Safety Title */}

                  <h4 className="min-w-0 flex-1 break-words text-[12px] leading-[17px] font-semibold text-[#365344] sm:text-[13px] sm:leading-[19px]">

                    {item.title}

                  </h4>

                </article>
              ))}

            </div>

          </>
        )}

        {/* ================= SAFETY INFORMATION BANNER ================= */}

        <div
          className={`flex items-center gap-[9px] rounded-[14px] border border-[#CFE8D7] bg-[#EAF7EF] px-3 py-[11px] ${
            items.length > 0 ? "mt-[14px]" : ""
          }`}
        >

          <ShieldCheck
            size={19}
            strokeWidth={2}
            aria-hidden="true"
            className="shrink-0 text-[#228B54]"
          />

          <p className="text-[12px] leading-[18px] font-medium text-[#287448] sm:text-[13px]">

            Respect, consent, and personal boundaries
            are important at every event.

          </p>

        </div>

      </div>

      {/* ================= STATIC SAFETY ACTIONS ================= */}

      <div className="mt-3 grid grid-cols-2 gap-[10px] sm:grid-cols-4">

        {SAFETY_ACTIONS.map((action) => {

          const Icon = action.icon;

          const isSOS =
            action.id === "SOS";

          return (
            <div
              key={action.id}
              className={`group flex min-h-[74px] flex-col items-center justify-center gap-[7px] rounded-[16px] border bg-white px-2 py-3 transition-all duration-300 hover:border-[#F5B8CA] hover:bg-[#FDE4E9] ${
                isSOS
                  ? "border-[#F4CDD5] text-[#E94D65]"
                  : "border-[#EAE6E2] text-[#202020]"
              }`}
            >

              {/* Action Icon */}

              <Icon
                size={22}
                strokeWidth={1.9}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:scale-110"
              />

              {/* Action Title */}

              <span className="text-center text-[12px] leading-[16px] font-bold sm:text-[13px]">

                {action.title}

              </span>

            </div>
          );
        })}

      </div>

    </section>
  );
}
