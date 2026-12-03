
"use client";

import { useState, useId } from "react";

import {
  ChevronDown,
  X,
} from "lucide-react";

import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventInclusionsData,
} from "../utils/event-details.mapper";

// ======================================================
// EVENT INCLUSIONS COMPONENT
// ======================================================

export default function EventInclusions({
  event,
}: EventSectionProps) {
  // ====================================================
  // STEP 1 - GET API INCLUSIONS DATA
  // ====================================================

  const {
    included,
    notIncluded,
  } = mapEventInclusionsData(event);

  // ====================================================
  // STEP 2 - DROPDOWN STATE
  // ====================================================

  const [isExpanded, setIsExpanded] =
    useState(false);

  const notIncludedId = useId();

  // ====================================================
  // STEP 3 - CHECK AVAILABLE DATA
  // ====================================================

  const hasIncluded =
    included.length > 0;

  const hasNotIncluded =
    notIncluded.length > 0;

  if (!hasIncluded && !hasNotIncluded) {
    return null;
  }

  // ====================================================
  // STEP 4 - RENDER INCLUSIONS
  // ====================================================

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      {hasIncluded && (
        <h2 className="mb-4 text-[20px] leading-[26px] font-bold text-[#202020]">
          Everything Included in Your Experience
        </h2>
      )}

      {/* ================= INCLUDED FACILITIES ================= */}

      {hasIncluded && (
        <div className="rounded-[22px] border border-[#EAE6E2] bg-white p-4 shadow-[0_5px_18px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.03)]">

          <div className="grid grid-cols-2 gap-x-4 gap-y-4">

            {included.map((item) => (
              <div
                key={item.id}
                className="flex min-w-0 items-center gap-[10px]"
              >

                {/* Facility Icon */}

                <div
                  style={{
                    backgroundColor:
                      item.background,
                  }}
                  className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[12px] text-[18px]"
                >
                  {item.icon}
                </div>

                {/* Facility Title */}

                <span className="text-[12px] leading-[17px] font-semibold text-[#202020] sm:text-[14px] sm:leading-[20px]">
                  {item.title}
                </span>

              </div>
            ))}

          </div>

        </div>
      )}

      {/* ================= NOT INCLUDED CARD ================= */}

      {hasNotIncluded && (
        <div
          className={`${hasIncluded ? "mt-3" : ""} overflow-hidden rounded-[20px] border border-[#EAE6E2] bg-white shadow-[0_5px_18px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.03)]`}
        >

          {/* Dropdown Button */}

          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={notIncludedId}
            onClick={() =>
              setIsExpanded(
                (previous) => !previous,
              )
            }
            className="flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left"
          >

            <span className="text-[15px] font-bold text-[#202020]">
              Not Included
            </span>

            <ChevronDown
              size={16}
              strokeWidth={2}
              className={`shrink-0 text-[#908B85] transition-transform duration-300 ${
                isExpanded
                  ? "rotate-180"
                  : ""
              }`}
            />

          </button>

          {/* Expandable Content */}

          <div
            id={notIncludedId}
            inert={!isExpanded}
            className={`grid transition-all duration-300 ease-in-out ${
              isExpanded
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >

            <div className="overflow-hidden">

              <div className="mx-4 border-t border-[#EAE6E2] pb-4 pt-3">

                <div className="space-y-3">

                  {notIncluded.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2"
                    >

                      <X
                        size={15}
                        strokeWidth={2}
                        className="shrink-0 text-[#EE4D78]"
                      />

                      <span className="text-[13px] leading-[18px] text-[#65615D]">
                        {item}
                      </span>

                    </div>
                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>
      )}

    </section>
  );
}
