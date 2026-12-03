
"use client";

import { useState } from "react";
import { UserRound } from "lucide-react";

import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventReviewsData,
} from "../utils/event-details.mapper";

// ======================================================
// REVIEW IMAGE COMPONENT
// ======================================================

function ReviewEventImage({
  src,
  name,
}: {
  src: string;
  name: string;
}) {

  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  // Hide image when missing or failed.

  if (!src || failedImage === src) {
    return null;
  }

  return (
    <div className="h-[125px] w-full shrink-0 overflow-hidden bg-[#F4F1ED]">

      <img
        src={src}
        alt={`Event experience shared by ${name}`}
        loading="lazy"
        onError={() => setFailedImage(src)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

    </div>
  );
}

// ======================================================
// REVIEW PROFILE PHOTO
// ======================================================

function ReviewProfilePhoto({
  src,
  name,
}: {
  src: string;
  name: string;
}) {

  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const hasPhoto =
    Boolean(src) && failedImage !== src;

  if (!hasPhoto) {
    return (
      <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#F4F1ED]">

        <UserRound
          size={20}
          strokeWidth={1.8}
          className="text-[#908B85]"
        />

      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailedImage(src)}
      className="h-[40px] w-[40px] shrink-0 rounded-full object-cover"
    />
  );
}

// ======================================================
// MAIN EVENT REVIEWS COMPONENT
// ======================================================

export default function EventReviews({
  event,
}: EventSectionProps) {

  // ====================================================
  // STEP 1 - GET DYNAMIC API DATA
  // ====================================================

  const {
    ratingSummary,
    reviews,
    hasRatingData,
    hasCompleteDistribution,
  } = mapEventReviewsData(event);

  // ====================================================
  // STEP 2 - HIDE SECTION WHEN NO DATA
  // ====================================================

  if (!hasRatingData) {
    return null;
  }

  if (
    ratingSummary.totalReviews === 0 &&
    reviews.length === 0
  ) {
    return null;
  }

  // ====================================================
  // STEP 3 - RENDER ORIGINAL DESIGN
  // ====================================================

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      <h2 className="mb-4 text-[20px] leading-[26px] font-bold text-[#202020]">

        Real Experiences, Real Connections

      </h2>

      {/* ================= RATING SUMMARY CARD ================= */}

      <div className="flex items-center gap-4 rounded-[24px] border border-[#EAE6E2] bg-white p-4 shadow-[0_5px_18px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.03)] sm:gap-5 sm:p-[18px]">

        {/* ================= OVERALL RATING ================= */}

        <div className="flex shrink-0 flex-col items-center">

          {/* Rating Number */}

          <span className="text-[36px] leading-none font-bold tracking-[-1.5px] text-[#202020] sm:text-[44px]">

            {ratingSummary.averageRating.toFixed(1)}

          </span>

          {/* ================= DYNAMIC RATING STARS ================= */}

          <div
            aria-label={`${ratingSummary.averageRating} out of 5 stars`}
            className="mt-[5px] text-[15px] leading-[18px] tracking-[1px] text-[#FFAA18] sm:text-[16px]"
          >

            {Array.from(
              { length: 5 },
              (_, index) => {

                const fillPercentage =
                  Math.min(
                    1,
                    Math.max(
                      0,
                      ratingSummary.averageRating - index,
                    ),
                  ) * 100;

                return (
                  <span
                    key={index}
                    aria-hidden="true"
                    className="relative inline-block text-[#E5DFDA]"
                  >

                    ★

                    <span
                      className="absolute inset-0 overflow-hidden text-[#FFAA18]"
                      style={{
                        width: `${fillPercentage}%`,
                      }}
                    >
                      ★
                    </span>

                  </span>
                );
              },
            )}

          </div>

          {/* ================= TOTAL REVIEWS ================= */}

          <p className="mt-[6px] text-[12px] leading-[18px] whitespace-nowrap text-[#908B85] sm:text-[13px]">

            {ratingSummary.totalReviews}{" "}

            {ratingSummary.totalReviews === 1
              ? "review"
              : "reviews"}

          </p>

        </div>

        {/* ================= RATING DISTRIBUTION ================= */}

        {hasCompleteDistribution ? (
          <div className="min-w-0 flex-1 space-y-[5px]">

            {ratingSummary.distribution.map((item) => (
              <div
                key={item.stars}
                className="flex items-center gap-[8px]"
              >

                {/* Rating Label */}

                <span className="w-[8px] shrink-0 text-[12px] leading-[12px] font-semibold text-[#908B85]">

                  {item.stars}

                </span>

                {/* Rating Progress Bar */}

                <div
                  role="progressbar"
                  aria-label={`${item.stars}-star reviews`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={item.percentage}
                  title={`${item.count} reviews · ${item.percentage.toFixed(1)}%`}
                  className="h-[6px] flex-1 overflow-hidden rounded-full bg-[#F1E6EB]"
                >

                  <div
                    style={{
                      width: `${item.percentage}%`,
                    }}
                    className="h-full rounded-l-full bg-[#FFAA18]"
                  />

                </div>

              </div>
            ))}

          </div>
        ) : (
          <p className="min-w-0 flex-1 text-[12px] leading-[18px] text-[#908B85]">

            Rating breakdown unavailable.

          </p>
        )}

      </div>

      {/* ================= REVIEW CARDS ================= */}

      {reviews.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-3">

          {reviews.map((review) => (
            <article
              key={review.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#EAE6E2] bg-white shadow-[0_5px_18px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-[#F5CBD6] hover:bg-[#FDE4E9] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
            >

              {/* ================= REVIEW EVENT IMAGE ================= */}

              {review.eventPhoto && (
                <ReviewEventImage
                  src={review.eventPhoto}
                  name={review.name}
                />
              )}

              {/* ================= REVIEW CONTENT ================= */}

              <div className="flex flex-1 flex-col p-[15px]">

                {/* Reviewer Profile */}

                <div className="flex items-center gap-[10px]">

                  {/* Profile Photo */}

                  <ReviewProfilePhoto
                    src={review.profilePhoto}
                    name={review.name}
                  />

                  {/* Reviewer Name And Stars */}

                  <div className="min-w-0">

                    <h3 className="text-[15px] leading-[20px] font-bold text-[#202020]">

                      {review.name}

                    </h3>

                    <div
                      aria-label={`${review.rating} out of 5 stars`}
                      className="mt-[5px] flex items-center text-[13px] leading-[16px] text-[#FFAA18]"
                    >

                      {Array.from(
                        { length: 5 },
                        (_, index) => (
                          <span
                            key={index}
                            className={
                              index < review.rating
                                ? "text-[#FFAA18]"
                                : "text-[#E5DFDA]"
                            }
                          >

                            ★

                          </span>
                        ),
                      )}

                    </div>

                  </div>

                </div>

                {/* ================= OPTIONAL REVIEW TITLE ================= */}

                {review.title && (
                  <h4 className="mt-[12px] text-[14px] leading-[20px] font-bold text-[#202020]">

                    {review.title}

                  </h4>
                )}

                {/* ================= REVIEW DESCRIPTION ================= */}

                {review.review && (
                  <p className="mt-[12px] text-[13px] leading-[21px] text-[#65615D] sm:text-[14px]">

                    &quot;{review.review}&quot;

                  </p>
                )}

              </div>

            </article>
          ))}

        </div>
      )}

    </section>
  );
}
