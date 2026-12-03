
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Check,
  ChevronRight,
  UserRound,
} from "lucide-react";

import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventHostData,
} from "../utils/event-details.mapper";

// ======================================================
// PROFILE IMAGE COMPONENT
// ======================================================

type ProfileImageProps = {
  src: string | null;
  alt: string;
  type: "host" | "organizer";
};

function ProfileImage({
  src,
  alt,
  type,
}: ProfileImageProps) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const showImage =
    Boolean(src) && failedImage !== src;

  // Display API image

  if (showImage && src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailedImage(src)}
        className={`h-full w-full object-cover ${
          type === "host"
            ? "rounded-full"
            : "rounded-[14px]"
        }`}
      />
    );
  }

  // Organizer fallback icon

  if (type === "organizer") {
    return <span>🎉</span>;
  }

  // Host fallback icon

  return (
    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#F4F1ED]">
      <UserRound
        size={28}
        className="text-[#908B85]"
      />
    </div>
  );
}

// ======================================================
// EVENT HOST COMPONENT
// ======================================================

export default function EventHost({
  event,
}: EventSectionProps) {

  // ====================================================
  // STEP 1 - GET HOST AND ORGANIZER DATA
  // ====================================================

  const { host, organizer } =
    mapEventHostData(event);

  // ====================================================
  // STEP 2 - HOST DESIGNATION AND HOSTED EVENTS
  // ====================================================

  const hostDetails = host
    ? [
        host.designation,

        host.hostedEvents !== null
          ? `${host.hostedEvents} ${
              host.hostedEvents === 1
                ? "event"
                : "events"
            } hosted`
          : "",
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  // ====================================================
  // STEP 3 - ORGANIZER STATISTICS
  // ====================================================

  const organizerDetails = organizer
    ? [
        organizer.isVerified
          ? "Verified organiser"
          : "Organiser",

        organizer.totalEvents !== null
          ? `${organizer.totalEvents} ${
              organizer.totalEvents === 1
                ? "event"
                : "events"
            }`
          : "",

        organizer.rating !== null
          ? `${organizer.rating.toFixed(1)} ★`
          : "",
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  // ====================================================
  // STEP 4 - EMPTY DATA HANDLING
  // ====================================================

  if (!host && !organizer) {
    return null;
  }

  // ====================================================
  // STEP 5 - RENDER COMPONENT
  // ====================================================

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      <h2 className="mb-[14px] text-[20px] leading-[26px] font-bold text-[#202020]">
        {host
          ? "Meet Your Event Host"
          : "Meet Your Event Organiser"}
      </h2>

      {/* ================= MAIN HOST CARD ================= */}

      <div className="rounded-[26px] border border-[#EAE6E2] bg-white p-4 shadow-[0_5px_18px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">

        {/* ================= HOST PROFILE ================= */}

        {host && (
          <>

            <div className="flex items-center gap-3">

              {/* Host Photo */}

              <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#F8BACC] bg-white p-[3px]">

                <ProfileImage
                  src={host.profilePhoto}
                  alt={host.fullName}
                  type="host"
                />

              </div>

              {/* Host Information */}

              <div className="min-w-0 flex-1">

                {/* Host Name */}

                <h3 className="text-[17px] leading-[22px] font-bold text-[#202020]">
                  {host.fullName}
                </h3>

                {/* Host Title & Hosted Events */}

                {hostDetails && (
                  <p className="mt-[3px] text-[13px] leading-[18px] text-[#908B85]">
                    {hostDetails}
                  </p>
                )}

                {/* Host Speciality */}

                {host.speciality && (
                  <p className="mt-[3px] text-[13px] leading-[18px] text-[#908B85]">
                    {host.speciality}
                  </p>
                )}

                {/* ================= RATING & HOST LANGUAGES ================= */}

                {(host.rating !== null ||
                  host.languages.length > 0) && (

                  <div className="mt-[6px] inline-flex flex-wrap items-center gap-1 rounded-full bg-[#FDE4E9] px-[11px] py-[3px] text-[11px] leading-[15px] font-bold text-[#EE4D78]">

                    {/* Host Rating */}

                    {host.rating !== null && (
                      <>
                        <span>⭐</span>

                        <span>
                          {host.rating.toFixed(1)}
                        </span>
                      </>
                    )}

                    {/* Separator */}

                    {host.rating !== null &&
                      host.languages.length > 0 && (
                        <span>·</span>
                      )}

                    {/* Dynamic Host Languages */}

                    {host.languages.length > 0 && (
                      <span>
                        Speaks{" "}
                        {host.languages.join(", ")}
                      </span>
                    )}

                  </div>
                )}

              </div>

            </div>

            {/* ================= HOST MESSAGE ================= */}

            {host.message && (
              <div className="mt-[14px] rounded-[19px] border border-[#EAE6E2] bg-[#F8F7F5] p-[13px]">

                <p className="text-[11px] leading-[15px] font-bold tracking-[0.7px] text-[#908B85]">
                  A MESSAGE FROM YOUR HOST
                </p>

                <p className="mt-[6px] whitespace-pre-line text-[13px] leading-[20px] text-[#65615D]">
                  {host.message}
                </p>

              </div>
            )}

          </>
        )}

        {/* ================= ORGANIZER CARD ================= */}

        {organizer && (
          <Link
            href={`/events/organizers/${encodeURIComponent(
              organizer.id,
            )}`}
            className={`group ${
              host ? "mt-[14px]" : ""
            } flex items-center justify-between gap-3 rounded-[19px] border border-[#EAE6E2] bg-[#F8F7F5] p-[13px] transition-all duration-300 ease-in-out hover:border-[#F5DFE5] hover:bg-[#FDE4E9] focus-visible:bg-[#FDE4E9]`}
          >

            {/* Organizer Left Content */}

            <div className="flex min-w-0 items-center gap-3">

              {/* Organizer Logo */}

              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-white text-[22px] shadow-[0_3px_10px_rgba(0,0,0,0.04)]">

                <ProfileImage
                  src={organizer.logo}
                  alt={organizer.name}
                  type="organizer"
                />

              </div>

              {/* Organizer Information */}

              <div className="min-w-0">

                {/* Organised By Label */}

                <p className="text-[11px] leading-[15px] font-bold tracking-[0.7px] text-[#908B85]">
                  ORGANISED BY
                </p>

                {/* Organizer Name */}

                <div className="mt-[2px] flex items-center gap-[5px]">

                  <h4 className="truncate text-[15px] leading-[20px] font-bold text-[#202020]">
                    {organizer.name}
                  </h4>

                  {/* Verified Badge */}

                  {organizer.isVerified && (
                    <span
                      aria-label="Verified organiser"
                      className="flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full bg-[#338AFF]"
                    >

                      <Check
                        size={11}
                        strokeWidth={3}
                        className="text-white"
                      />

                    </span>
                  )}

                </div>

                {/* Organizer Statistics */}

                <p className="mt-[2px] text-[12px] leading-[17px] text-[#908B85]">
                  {organizerDetails}
                </p>

              </div>

            </div>

            {/* View Page */}

            <div className="flex shrink-0 items-center gap-[2px] text-[12px] font-bold whitespace-nowrap text-[#EE4D78]">

              <span>View page</span>

              <ChevronRight
                size={13}
                strokeWidth={2.5}
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
              />

            </div>

          </Link>
        )}

      </div>

    </section>
  );
}
