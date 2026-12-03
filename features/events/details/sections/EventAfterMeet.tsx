
import type {
  EventSectionProps,
} from "../types/event-details.types";
import { mapEventAfterExperienceData } from "../utils/event-details.utils";



// ======================================================
// EVENT AFTER EXPERIENCE COMPONENT
// ======================================================

export default function EventAfterExperience({
  event,
}: EventSectionProps) {

  // ====================================================
  // STEP 1 - GET DYNAMIC API DATA
  // ====================================================

  const {
    steps,

    totalSteps,
  } = mapEventAfterExperienceData(event);

  // ====================================================
  // STEP 2 - EMPTY DATA HANDLING
  // ====================================================

  if (steps.length === 0) {
    return null;
  }

  // ====================================================
  // STEP 3 - RENDER SECTION
  // ====================================================

  return (
    <section className="w-full min-w-0 rounded-[24px] bg-linear-to-br from-[#FDE4E9] to-[#FFF3F6] p-4">

      {/* ================= SECTION HEADING ================= */}

      <div className="mb-4 flex flex-wrap items-center gap-3">

        <h2 className="text-[16px] leading-[22px] font-bold text-[#202020]">

          After the event 💌

        </h2>

        {/* Dynamic Step Count */}

        <span className="text-[12px] font-semibold text-[#908B85]">

          {totalSteps}{" "}

          {totalSteps === 1
            ? "simple step"
            : "simple steps"}

        </span>

      </div>

      {/* ================= VERTICAL TIMELINE ================= */}

      <div className="space-y-[14px]">

        {steps.map((step, index) => {

          const isLast =
            index === steps.length - 1;

          return (
            <div
              key={step.id}
              className="relative flex min-h-[46px] items-center gap-3"
            >

              {/* ================= VERTICAL CONNECTING LINE ================= */}

              {!isLast && (
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 bottom-[-38px] left-[16px] border-l-2 border-dashed border-[#EE4D78]"
                />
              )}

              {/* ================= DYNAMIC STEP NUMBER ================= */}

              <div className="relative z-10 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-[#EE4D78] to-[#C8325B] text-[14px] leading-none font-bold text-white shadow-sm">

                {step.id}

              </div>

              {/* ================= DYNAMIC STEP ICON ================= */}

              <div
                aria-hidden="true"
                className="relative flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[15px] bg-white text-[22px] shadow-[0_4px_12px_rgba(238,77,120,0.08)]"
              >

                {step.icon}

              </div>

              {/* ================= DYNAMIC STEP CONTENT ================= */}

              <div className="min-w-0 flex-1">

                <h3 className="break-words text-[14px] leading-[19px] font-bold text-[#202020]">

                  {step.title}

                </h3>

              </div>

            </div>
          );
        })}

      </div>

      {/* ================= STATIC PRIVACY INFORMATION ================= */}

      <div className="mt-4 flex min-h-[36px] items-center justify-center rounded-[15px] bg-white/95 px-3 py-2">

        <p className="text-center text-[12px] leading-[17px] font-semibold text-[#202020]">

          🔒 Not mutual? Nobody is told. No awkward moments.

        </p>

      </div>

    </section>
  );
}
