
"use client";

import { useState } from "react";

import type {
  EventSectionProps,
} from "../types/event-details.types";

import {
  mapEventHighlightsData,
} from "../utils/event-details.mapper";

import EventGalleryModal from "../components/EventGalleryModal";

// ======================================================
// EVENT HIGHLIGHTS COMPONENT
// ======================================================

export default function EventHighlights({
  event,
}: EventSectionProps) {

  // ====================================================
  // STEP 1 - GALLERY MODAL STATE
  // ====================================================

  const [selectedPhoto, setSelectedPhoto] =
    useState<number | null>(null);

  // ====================================================
  // STEP 2 - GET DYNAMIC HIGHLIGHT DATA
  // ====================================================

  const { caption, photos } =
    mapEventHighlightsData(event);

  // ====================================================
  // STEP 3 - VISIBLE AND REMAINING PHOTOS
  // ====================================================

  const visiblePhotos =
    photos.slice(0, 5);

  const remainingPhotos = Math.max(
    0,
    photos.length - visiblePhotos.length,
  );

  const photoCount =
    visiblePhotos.length;

  // ====================================================
  // STEP 4 - DYNAMIC GRID LAYOUT
  // ====================================================

  const gridClassName =
    photoCount === 1
      ? "grid-cols-1 grid-rows-[177px] sm:grid-rows-[239px] lg:grid-rows-[290px]"
      : photoCount === 2
        ? "grid-cols-[1.25fr_1fr] grid-rows-[177px] sm:grid-rows-[239px] lg:grid-rows-[290px]"
        : photoCount === 3
          ? "grid-cols-[1.25fr_1fr] grid-rows-[85px_85px] sm:grid-rows-[115px_115px] lg:grid-rows-[140px_140px]"
          : "grid-cols-[1.25fr_1fr] grid-rows-[85px_85px_65px] sm:grid-rows-[115px_115px_85px] lg:grid-rows-[140px_140px_106px]";

  // ====================================================
  // STEP 5 - DYNAMIC GRID POSITIONS
  // ====================================================

  const gridPositions =
    photoCount === 1
      ? [
          "col-start-1 row-start-1",
        ]
      : photoCount === 2
        ? [
            "col-start-1 row-start-1",

            "col-start-2 row-start-1",
          ]
        : photoCount === 3
          ? [
              "col-start-1 row-start-1 row-span-2",

              "col-start-2 row-start-1",

              "col-start-2 row-start-2",
            ]
          : photoCount === 4
            ? [
                "col-start-1 row-start-1 row-span-2",

                "col-start-2 row-start-1",

                "col-start-2 row-start-2",

                "col-start-1 row-start-3 col-span-2",
              ]
            : [
                "col-start-1 row-start-1 row-span-2",

                "col-start-2 row-start-1",

                "col-start-2 row-start-2",

                "col-start-1 row-start-3",

                "col-start-2 row-start-3",
              ];

  // ====================================================
  // STEP 6 - EMPTY DATA HANDLING
  // ====================================================

  if (photos.length === 0) {
    return null;
  }

  // ====================================================
  // STEP 7 - RENDER HIGHLIGHTS SECTION
  // ====================================================

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      <div className="mb-[16px] flex items-end justify-between gap-3">

        <div className="min-w-0">

          <h2 className="text-[20px] leading-[26px] font-bold text-[#202020]">
            Event Highlights ✨
          </h2>

          {/* Dynamic Highlights Caption */}

          {caption && (
            <p className="mt-1 text-[13px] leading-[18px] text-[#908B85]">
              {caption}
            </p>
          )}

        </div>

        {/* ================= VIEW ALL PHOTOS ================= */}

        <button
          type="button"
          onClick={() =>
            setSelectedPhoto(0)
          }
          className="shrink-0 cursor-pointer text-[12px] font-bold whitespace-nowrap text-[#EE4D78] transition-colors duration-200 hover:text-[#C5345D] sm:text-[14px]"
        >

          View All Photos

        </button>

      </div>

      {/* ================= MOSAIC PHOTO GALLERY ================= */}

      <div
        className={`grid gap-[7px] sm:gap-[9px] lg:gap-[10px] ${gridClassName}`}
      >

        {visiblePhotos.map((photo, index) => {

          const showOverlay =
            index === visiblePhotos.length - 1 &&
            remainingPhotos > 0;

          return (
            <button
              key={photo.id}
              type="button"
              aria-label={
                showOverlay
                  ? `View ${remainingPhotos} more photos`
                  : `View ${photo.alt}`
              }
              onClick={() =>
                setSelectedPhoto(
                  showOverlay
                    ? visiblePhotos.length
                    : index,
                )
              }
              className={`group relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-[16px] bg-[#F4F1ED] sm:rounded-[19px] ${gridPositions[index]}`}
            >

              {/* ================= GALLERY IMAGE ================= */}

              <img
                src={photo.imageUrl}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* ================= NORMAL HOVER OVERLAY ================= */}

              {!showOverlay && (
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
              )}

              {/* ================= REMAINING PHOTOS OVERLAY ================= */}

              {showOverlay && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 transition-colors duration-300 group-hover:bg-black/60">

                  <span className="text-[13px] font-bold text-white sm:text-[16px]">

                    +{remainingPhotos} photos

                  </span>

                </div>
              )}

            </button>
          );
        })}

      </div>

      {/* ================= PHOTO GALLERY MODAL ================= */}

      {selectedPhoto !== null &&
        selectedPhoto >= 0 &&
        selectedPhoto < photos.length && (

          <EventGalleryModal
            photos={photos}
            initialIndex={selectedPhoto}
            onClose={() =>
              setSelectedPhoto(null)
            }
          />

        )}

    </section>
  );
}
