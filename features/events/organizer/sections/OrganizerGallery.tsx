
"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import OrganizerImage from "../components/OrganizerImage";

import type {
  OrganizerPastTripPhoto,
} from "../types/organizer-profile.types";

type OrganizerGalleryProps = {
  photos: OrganizerPastTripPhoto[] | null;
};

const INITIAL_PHOTO_LIMIT = 4;

export default function OrganizerGallery({
  photos,
}: OrganizerGalleryProps) {

  const gallery = (photos ?? []).filter(
    (photo) =>
      photo.id && Boolean(photo.imageUrl),
  );

  // ================= STATES =================

  const [showAll, setShowAll] =
    useState(false);

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const galleryLength = gallery.length;

  const visiblePhotos = showAll
    ? gallery
    : gallery.slice(0, INITIAL_PHOTO_LIMIT);

  const activePhoto =
    activeIndex !== null
      ? gallery[activeIndex]
      : null;

  const hasMorePhotos =
    galleryLength > INITIAL_PHOTO_LIMIT;

  const isGalleryOpen =
    activeIndex !== null &&
    Boolean(activePhoto);

  // ================= KEYBOARD NAVIGATION =================

  useEffect(() => {
    if (!isGalleryOpen) return;

    const handleKeyDown = (
      event: KeyboardEvent,
    ) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (
        event.key === "ArrowRight" &&
        galleryLength > 1
      ) {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current + 1) % galleryLength,
        );
      }

      if (
        event.key === "ArrowLeft" &&
        galleryLength > 1
      ) {
        setActiveIndex((current) =>
          current === null
            ? null
            : (
                current -
                1 +
                galleryLength
              ) % galleryLength,
        );
      }
    };

    const originalOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        originalOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [isGalleryOpen, galleryLength]);

  // ================= HIDE EMPTY SECTION =================

  if (galleryLength === 0) {
    return null;
  }

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADER ================= */}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

        <h2 className="text-[21px] leading-[28px] font-extrabold text-[#202020] sm:text-[24px]">

          From past trips

        </h2>

        {hasMorePhotos && (
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() =>
              setShowAll((previous) => !previous)
            }
            className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-bold text-[#D63260] transition-colors hover:text-[#B52B50] sm:text-[14px]"
          >

            {showAll
              ? "Show less"
              : "View all"}

            {!showAll && (
              <span>
                ({galleryLength})
              </span>
            )}

            <ArrowRight
              size={16}
              strokeWidth={2.3}
              className={`transition-transform duration-300 ${
                showAll
                  ? "-rotate-90"
                  : "group-hover:translate-x-1"
              }`}
            />

          </button>
        )}

      </div>

      {/* ================= PHOTO GRID ================= */}

<div className="grid w-full min-w-0 grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-4 lg:gap-4 xl:gap-5">
        {visiblePhotos.map((photo, index) => (
          <button
            type="button"
            key={photo.id}
            aria-label={`View ${photo.eventTitle} photo ${index + 1}`}
            onClick={() =>
              setActiveIndex(index)
            }
            className="group relative aspect-square w-full min-w-0 overflow-hidden rounded-[14px] bg-[#F4F1ED] sm:rounded-[18px]"
          >

            <OrganizerImage
              src={photo.imageUrl}
              alt={photo.eventTitle}
              className="transition-transform duration-500 group-hover:scale-110"
            />

          </button>
        ))}

      </div>

      {/* ================= PHOTO PREVIEW MODAL ================= */}

      {activePhoto &&
        activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Past trip photo gallery"
            onClick={() =>
              setActiveIndex(null)
            }
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          >

            {/* ================= CLOSE BUTTON ================= */}

            <button
              type="button"
              aria-label="Close gallery"
              onClick={() =>
                setActiveIndex(null)
              }
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X size={25} />
            </button>

            {/* ================= PREVIOUS PHOTO ================= */}

            {galleryLength > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(event) => {
                  event.stopPropagation();

                  setActiveIndex(
                    (
                      activeIndex -
                      1 +
                      galleryLength
                    ) % galleryLength,
                  );
                }}
                className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={26} />
              </button>
            )}

            {/* ================= ACTIVE PHOTO ================= */}

            <div
              onClick={(event) =>
                event.stopPropagation()
              }
              className="flex max-h-[85vh] w-full max-w-[1100px] flex-col items-center gap-4"
            >

              <div className="flex h-[65vh] w-full items-center justify-center overflow-hidden rounded-[16px] bg-black sm:h-[75vh]">

                <OrganizerImage
                  src={activePhoto.imageUrl}
                  alt={activePhoto.eventTitle}
                  className="!object-contain"
                />

              </div>

              {/* ================= PHOTO COUNTER ================= */}

              <p className="text-center text-[14px] font-medium text-white">

                {activePhoto.eventTitle}

                {" · "}

                {activeIndex + 1} / {galleryLength}

              </p>

            </div>

            {/* ================= NEXT PHOTO ================= */}

            {galleryLength > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={(event) => {
                  event.stopPropagation();

                  setActiveIndex(
                    (activeIndex + 1) %
                      galleryLength,
                  );
                }}
                className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6 sm:h-12 sm:w-12"
              >
                <ChevronRight size={26} />
              </button>
            )}

          </div>
        )}

    </section>
  );
}
