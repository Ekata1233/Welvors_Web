
"use client";

import Link from "next/link";

import {
  ArrowLeft,
  Check,
  MessageCircle,
  Plus,
} from "lucide-react";

import { useRouter } from "next/navigation";

import OrganizerImage from "../components/OrganizerImage";

import type {
  OrganizerProfile,
  OrganizerActions,
} from "../types/organizer-profile.types";

type OrganizerHeroProps = {
  profile: OrganizerProfile;
  actions: OrganizerActions | null;
};

export default function OrganizerHero({
  profile,
  actions,
}: OrganizerHeroProps) {

  const router = useRouter();

  const cities = Array.from(
    new Set(
      [
        profile.baseCity,
        ...(profile.hostingCities ?? []),
      ].filter(
        (city): city is string =>
          Boolean(city?.trim()),
      ),
    ),
  );

  const categories = (
    profile.categories ?? []
  ).filter((category) => category.label);

  const requiresLogin =
    actions?.requiresLogin === true;

  const loginUrl =
    `/login?redirect=${encodeURIComponent(
      `/events/organizers/${profile.businessId}`,
    )}`;

  const buttonClass =
    "flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[17px] px-5 py-3 text-[15px] font-bold transition-all duration-300";

  return (
    <section className="w-full min-w-0">

      {/* ================= COVER PHOTO ================= */}

      <div className="relative h-[190px] w-full overflow-hidden bg-[#F4F1ED] sm:h-[280px] lg:h-[340px] xl:h-[380px]">

        <OrganizerImage
          src={profile.coverPhotoUrl}
          alt={profile.name}
          eager
        />

        <div className="absolute inset-0 bg-black/15" />

        {/* ================= BACK BUTTON ================= */}

        <button
          type="button"
          aria-label="Go back"
          onClick={() => {
            if (window.history.length > 1) {
              router.back();
            } else {
              router.push("/events");
            }
          }}
          className="absolute top-4 left-4 z-10 flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/95 text-[#202020] shadow-lg transition-colors hover:bg-[#FDE4E9] sm:top-6 sm:left-6 sm:h-[48px] sm:w-[48px] lg:left-10"
        >
          <ArrowLeft
            size={24}
            strokeWidth={2.5}
          />
        </button>

      </div>

      {/* ================= PROFILE CONTENT ================= */}

      <div className="relative mx-auto max-w-[1440px] px-5 pb-2 sm:px-8 lg:px-10 xl:px-12">

        {/* ================= OVERLAPPING LOGO ================= */}

        <div className="relative z-10 -mt-[46px] flex h-[94px] w-[94px] items-center justify-center overflow-hidden rounded-[28px] border-[4px] border-white bg-white shadow-[0_12px_35px_rgba(0,0,0,0.13)] sm:-mt-[60px] sm:h-[120px] sm:w-[120px] sm:rounded-[32px] lg:-mt-[70px] lg:h-[140px] lg:w-[140px]">

          <OrganizerImage
            src={profile.logoUrl}
            alt={`${profile.name} logo`}
            fallback="logo"
          />

        </div>

        {/* ================= INFORMATION AND ACTIONS ================= */}

        <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">

          <div className="min-w-0 flex-1">

            {/* ================= ORGANIZER NAME ================= */}

            <div className="flex items-center gap-2.5">

              <h1 className="text-[26px] leading-[1.2] font-extrabold tracking-[-0.5px] break-words text-[#202020] sm:text-[34px] lg:text-[38px]">

                {profile.name}

              </h1>

              {profile.isVerified && (
                <span
                  aria-label="Verified organizer"
                  className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#338AFF] sm:h-[28px] sm:w-[28px]"
                >
                  <Check
                    size={17}
                    strokeWidth={3}
                    className="text-white"
                  />
                </span>
              )}

            </div>

            {/* ================= DESCRIPTION ================= */}

            {(profile.description ||
              profile.tagline) && (
              <p className="mt-2 max-w-[850px] text-[15px] leading-[24px] whitespace-pre-line text-[#65615D] sm:text-[17px] sm:leading-[27px]">

                {profile.description ||
                  profile.tagline}

              </p>
            )}

            {/* ================= HOSTING SINCE ================= */}

            {profile.hostingSince && (
              <p className="mt-1 text-[13px] text-[#908B85]">

                Hosting since {profile.hostingSince}

              </p>
            )}

            {/* ================= PROFILE TAGS ================= */}

            {(cities.length > 0 ||
              categories.length > 0) && (
              <div className="mt-4 flex flex-wrap gap-2">

                {cities.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F0EA] px-3 py-1.5 text-[12px] font-bold text-[#65615D] sm:px-4 sm:text-[14px]">

                    📍 {cities.join(" · ")}

                  </span>
                )}

                {categories.map((category) => (
                  <span
                    key={category.id}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F0EA] px-3 py-1.5 text-[12px] font-bold text-[#65615D] sm:px-4 sm:text-[14px]"
                  >

                    {category.icon && (
                      <span>{category.icon}</span>
                    )}

                    {category.label}

                  </span>
                ))}

              </div>
            )}

          </div>

          {/* ================= FOLLOW & MESSAGE ================= */}

          {/* {actions && (
            <div className="grid w-full shrink-0 grid-cols-2 gap-3 lg:w-[340px] xl:w-[380px]">

              {requiresLogin ? (
                <Link
                  href={loginUrl}
                  className={`${buttonClass} bg-linear-to-r from-[#EE527E] to-[#C5345D] text-white hover:opacity-90`}
                >
                  <Plus size={19} />
                  Follow
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Follow API integration pending"
                  className={`${buttonClass} cursor-not-allowed bg-linear-to-r from-[#EE527E] to-[#C5345D] text-white opacity-60`}
                >

                  {actions.isFollowing ? (
                    <>
                      <Check size={18} />
                      Following
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      Follow
                    </>
                  )}

                </button>
              )}

              {requiresLogin ? (
                <Link
                  href={loginUrl}
                  className={`${buttonClass} border-2 border-[#EAE6E2] bg-white text-[#202020] hover:border-[#F5CBD6] hover:bg-[#FDE4E9]`}
                >
                  <MessageCircle
                    size={19}
                    className="text-[#C8B4D7]"
                  />
                  Message
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Message API integration pending"
                  className={`${buttonClass} cursor-not-allowed border-2 border-[#EAE6E2] bg-white text-[#202020] opacity-60`}
                >
                  <MessageCircle
                    size={19}
                    className="text-[#C8B4D7]"
                  />
                  Message
                </button>
              )}

            </div>
          )} */}

        </div>

      </div>

    </section>
  );
}
