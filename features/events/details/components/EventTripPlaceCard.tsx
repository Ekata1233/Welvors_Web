
"use client";

import { useState } from "react";

import {
  MapPin,
  ImageOff,
} from "lucide-react";

import type {
  mapEventTripPlaces,
} from "../utils/event-details.mapper";

// ======================================================
// COMPONENT PROPS
// ======================================================

type TripPlace =
  ReturnType<typeof mapEventTripPlaces>[number];

type EventTripPlaceCardProps = {
  place: TripPlace;

  index: number;

  totalPlaces: number;
};

// ======================================================
// EVENT TRIP PLACE CARD
// ======================================================

export default function EventTripPlaceCard({
  place,
  index,
  totalPlaces,
}: EventTripPlaceCardProps) {

  // ====================================================
  // IMAGE ERROR STATE
  // ====================================================

  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const hasPhoto = Boolean(
    place.photoUrl &&
      failedImage !== place.photoUrl,
  );

  // ====================================================
  // RENDER CARD
  // ====================================================

  return (

    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#EAE6E2] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(0,0,0,0.09)]">

      {/* ================= PLACE IMAGE ================= */}

      <div className="relative h-[160px] w-full shrink-0 bg-linear-to-br from-[#F9D6DE] to-[#FCE9E5] sm:h-[150px] xl:h-[175px]">

        {/* Image Container */}

        <div className="absolute inset-0 overflow-hidden">

          {hasPhoto && place.photoUrl ? (

            <img
              src={place.photoUrl}
              alt={place.name}
              loading="lazy"
              onError={() =>
                setFailedImage(place.photoUrl)
              }
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

          ) : (

            <div className="flex h-full w-full items-center justify-center">

              <ImageOff
                size={32}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-[#C69CA5]"
              />

            </div>

          )}

        </div>

        {/* ================= CARD COUNTER ================= */}

        {totalPlaces > 1 && (

          <div className="absolute top-3 right-3 flex items-center justify-center rounded-full bg-black/45 px-3 py-1.5 backdrop-blur-sm">

            <span className="text-[12px] leading-none font-bold text-white">

              {index + 1}/{totalPlaces}

            </span>

          </div>

        )}

        {/* ================= FLOATING PLACE EMOJI ================= */}

        <div className="absolute -bottom-[22px] left-4 z-10 flex h-[52px] w-[52px] items-center justify-center rounded-[17px] border border-white/80 bg-white shadow-[0_6px_18px_rgba(0,0,0,0.10)]">

          <span
            aria-hidden="true"
            className="text-[27px] leading-none"
          >

            {place.icon}

          </span>

        </div>

      </div>

      {/* ================= PLACE CONTENT ================= */}

      <div className="flex min-w-0 flex-1 flex-col px-4 pt-[32px] pb-5">

        {/* ================= PLACE NAME ================= */}

        <h3 className="text-[20px] leading-[26px] font-extrabold wrap-break-word text-[#202020]">

          {place.name}

        </h3>

        {/* ================= PLACE DURATION ================= */}

        {place.when && (

          <div className="mt-2 flex items-start gap-1.5">

            <MapPin
              size={15}
              strokeWidth={2.5}
              aria-hidden="true"
              className="mt-[2px] shrink-0 text-[#EE4D78]"
            />

            <p className="min-w-0 text-[13px] leading-[19px] font-bold wrap-break-word text-[#D63260]">

              {place.when}

            </p>

          </div>

        )}

        {/* ================= WHY SPECIAL ================= */}

        {place.whySpecial && (

          <p className="mt-3 text-[14px] leading-[22px] font-normal wrap-break-word text-[#716D67]">

            {place.whySpecial}

          </p>

        )}

        {/* ================= DYNAMIC PLACE TAGS ================= */}

        {place.tags.length > 0 && (

          <div className="mt-3 flex flex-wrap items-start gap-1.5">

            {place.tags.map((tag) => (

              <span
                key={tag}
                className="inline-flex min-w-0 max-w-full items-center rounded-[10px] bg-[#F4F1EB] px-2.5 py-1.5 text-[12px] leading-[17px] font-semibold wrap-break-word text-[#202020] transition-colors duration-300 hover:bg-[#FCE4EB]"
              >

                {tag}

              </span>

            ))}

          </div>

        )}

      </div>

    </article>

  );

}
