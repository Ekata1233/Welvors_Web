import { CalendarPlus } from "lucide-react";

import type { EventSectionProps } from "../types/event-details.types";

import { mapEventBeforeYouGoData } from "../utils/event-details.mapper";

// ======================================================
// EVENT BEFORE YOU GO COMPONENT
// ======================================================

export default function EventBeforeYouGo({ event }: EventSectionProps) {
  // ====================================================
  // STEP 1 - GET DYNAMIC PREPARATION DATA
  // ====================================================

  const {
    subtitle,

    items,

    calendarUrl,
  } = mapEventBeforeYouGoData(event);

  // ====================================================
  // STEP 2 - EMPTY DATA HANDLING
  // ====================================================

  if (items.length === 0 && !calendarUrl) {
    return null;
  }

  // ====================================================
  // STEP 3 - RENDER PREPARATION SECTION
  // ====================================================

  return (
    <section className="w-full min-w-0">
      {/* ================= SECTION HEADING ================= */}

      <div className="mb-[14px]">
        <h2 className="text-[20px] leading-[26px] font-bold text-[#202020]">
          Before You Go 🗓️
        </h2>

        <p className="mt-1 text-[13px] leading-[18px] text-[#908B85]">
          {subtitle}
        </p>
      </div>

      {/* ================= MAIN PREPARATION CARD ================= */}

      <div className="rounded-[26px] border border-[#EAE6E2] bg-white p-[14px] shadow-[0_5px_18px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.03)]">
        {/* ================= PREPARATION ITEMS ================= */}

        {items.length > 0 && (
          <div className="space-y-[3px]">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex min-h-[58px] items-center gap-3 rounded-[15px] px-2 py-[9px] transition-colors duration-300 hover:bg-[#FDE4E9]"
              >
                {/* Preparation Icon */}

                <div
                  style={{
                    backgroundColor: item.background,
                  }}
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] text-[21px]"
                >
                  {item.icon}
                </div>

                {/* Preparation Details */}

                <div className="min-w-0 flex-1">
                  {/* Title */}

                  <h3 className="text-[14px] leading-[19px] font-bold text-[#202020]">
                    {item.title}
                  </h3>

                  {/* Description */}

                  {item.description && (
                    <p className="mt-[3px] whitespace-pre-line text-[12px] leading-[18px] text-[#908B85] sm:text-[13px]">
                      {item.description}
                    </p>
                  )}

                  {/* ================= ADDITIONAL INFORMATION ================= */}

                  {item.additionalLines.length > 0 && (
                    <div className="mt-[5px]">
                      {/* Reminder Schedule Label */}

                      {item.id === "event-reminders" && (
                        <p className="mb-[5px] text-[11px] leading-[16px] font-semibold text-[#202020]">
                          Scheduled reminders:
                        </p>
                      )}

                      {/* Reminder Times In Horizontal Row */}

                      <div className="flex flex-wrap items-center gap-[6px]">
                        {item.additionalLines.map((line, index) => (
                          <div
                            key={`${item.id}-${index}`}
                            className={`inline-flex items-center gap-[5px] ${
                              item.id === "event-reminders"
                                ? "rounded-[8px] bg-[#FFF1DC] px-[8px] py-[4px]"
                                : ""
                            }`}
                          >
                            <span className="shrink-0 text-[11px]">🕒</span>

                            <span className="text-[11px] leading-[16px] font-medium text-[#908B85] sm:text-[12px]">
                              {line}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= ADD TO CALENDAR ================= */}

        {calendarUrl && (
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group ${
              items.length > 0 ? "mt-3" : ""
            } flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[15px] border border-[#EAE6E2] bg-white px-4 py-3 text-[14px] font-bold text-[#202020] transition-all duration-300 hover:border-[#F5CBD6] hover:bg-[#FDE4E9] hover:text-[#D9436C]`}
          >
            <CalendarPlus size={17} strokeWidth={2} />

            <span>Add to calendar</span>
          </a>
        )}
      </div>
    </section>
  );
}
