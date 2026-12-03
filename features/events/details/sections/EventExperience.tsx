
"use client";

import { useState } from "react";

import type {
  EventSectionProps,
  EventExperienceStep,
} from "../types/event-details.types";

import {
  mapEventExperienceData,
} from "../utils/event-details.mapper";

// ======================================================
// EXPERIENCE STEP IMAGE
// ======================================================

type ExperienceStepImageProps = {
  step: EventExperienceStep;
};

function ExperienceStepImage({
  step,
}: ExperienceStepImageProps) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const showImage =
    Boolean(step.image) &&
    failedImage !== step.image;

  // Display API image when available.

  if (showImage && step.image) {
    return (
      <img
        src={step.image}
        alt={step.title}
        loading="lazy"
        onError={() =>
          setFailedImage(step.image)
        }
        className="h-full w-full rounded-full object-cover"
      />
    );
  }

  // Display API icon when image is null
  // or the image fails to load.

  return (
    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#FFE4EB] text-[28px]">
      {step.icon || "✨"}
    </div>
  );
}

// ======================================================
// EVENT EXPERIENCE COMPONENT
// ======================================================

export default function EventExperience({
  event,
}: EventSectionProps) {
  // ====================================================
  // STEP 1 - GET EXPERIENCE DATA
  // ====================================================

  const experience =
    mapEventExperienceData(event);

  const steps = experience.steps;

  // ====================================================
  // STEP 2 - ACTIVE STEP STATE
  // ====================================================

  const [activeStep, setActiveStep] =
    useState(0);

  const activeStepIndex =
    activeStep >= 0 &&
    activeStep < steps.length
      ? activeStep
      : 0;

  const selectedStep =
    steps[activeStepIndex];

  // ====================================================
  // STEP 3 - HANDLE EMPTY EXPERIENCE
  // ====================================================

  if (
    steps.length === 0 ||
    !selectedStep
  ) {
    return null;
  }

  // ====================================================
  // STEP 4 - RENDER EXPERIENCE SECTION
  // ====================================================

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      <div className="mb-4">

        <h2 className="text-[20px] leading-[26px] font-bold text-[#202020]">
          Your Experience, Step by Step
        </h2>

        {/* API Experience Subtitle */}

        {experience.subtitle && (
          <p className="mt-1 text-[13px] leading-[18px] text-[#908B85]">
            {experience.subtitle}
          </p>
        )}

      </div>

      {/* ================= EXPERIENCE TIMELINE ================= */}

      <div className="w-full overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

        <div className="flex w-max items-start px-2 pt-2 md:px-3">

          {steps.map((step, index) => {
            const isActive =
              activeStepIndex === index;

            const isLast =
              index === steps.length - 1;

            return (
              <div
                key={step.id}
                className="relative w-[100px] shrink-0 sm:w-[110px]"
              >

                {/* Connecting Line */}

                {!isLast && (
                  <div className="absolute top-[36px] left-1/2 h-[2px] w-full bg-[#F5B8CA]" />
                )}

                {/* Step Button */}

                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    setActiveStep(index)
                  }
                  className="relative z-10 flex w-full cursor-pointer flex-col items-center text-center"
                >

                  {/* Circular Image */}

                  <div
                    className={`relative h-[74px] w-[74px] rounded-full border-2 bg-white p-[3px] transition-all duration-200 ${
                      isActive
                        ? "border-[#EE4D78]"
                        : "border-[#F5CBD6]"
                    }`}
                  >

                    {/* API Image or API Icon */}

                    <ExperienceStepImage
                      step={step}
                    />

                    {/* Step Number */}

                    <span
                      className={`absolute -top-[4px] -right-[4px] flex h-[23px] w-[23px] items-center justify-center rounded-full border-2 border-white text-[11px] leading-none font-bold shadow-sm ${
                        isActive
                          ? "bg-[#EE4D78] text-white"
                          : "bg-white text-[#EE4D78]"
                      }`}
                    >
                      {step.stepNumber}
                    </span>

                  </div>

                  {/* Step Title */}

                  <h3 className="mt-[7px] flex min-h-[32px] max-w-[95px] items-center justify-center text-[12px] leading-[15px] font-bold text-[#202020]">
                    {step.title}
                  </h3>

                  {/* Step Time */}

                  {step.time && (
                    <span className="mt-1 text-[11px] leading-[15px] font-semibold text-[#EE4D78]">
                      {step.time}
                    </span>
                  )}

                </button>

              </div>
            );
          })}

        </div>

      </div>

      {/* ================= SELECTED STEP DETAILS ================= */}

      <article
        aria-live="polite"
        className="mt-2 rounded-[20px] border border-[#EAE6E2] bg-white p-4 shadow-[0_5px_18px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.03)]"
      >

        {/* Step Number & Time */}

        <div className="flex items-center justify-between gap-3">

          <span className="text-[12px] font-bold tracking-[0.5px] text-[#EE4D78]">
            STEP {selectedStep.stepNumber} OF{" "}
            {steps.length}
          </span>

          {selectedStep.time && (
            <span className="text-[12px] font-bold text-[#EE4D78]">
              {selectedStep.time}
            </span>
          )}

        </div>

        {/* Step Title */}

        <h3 className="mt-2 text-[17px] leading-[22px] font-bold text-[#202020]">
          {selectedStep.title}
        </h3>

        {/* Step Description */}

        {selectedStep.description && (
          <p className="mt-[6px] text-[13px] leading-[20px] text-[#65615D]">
            {selectedStep.description}
          </p>
        )}

        {/* Step Location */}

        {selectedStep.location && (
          <p className="mt-[6px] text-[12px] leading-[18px] font-medium text-[#908B85]">
            📍 {selectedStep.location}
          </p>
        )}

        {/* Step Tags */}

        {selectedStep.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-[6px]">

            {selectedStep.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex min-h-[26px] items-center rounded-full bg-[#F4F1ED] px-[11px] py-1 text-[12px] leading-none font-semibold text-[#65615D]"
              >
                {tag}
              </span>
            ))}

          </div>
        )}

      </article>

    </section>
  );
}
