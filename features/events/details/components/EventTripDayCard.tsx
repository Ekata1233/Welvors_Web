
"use client";

import {
  useId,
  useState,
  type ReactNode,
} from "react";

import {
  Plus,
  Minus,
  ImageOff,
  Sun,
  MoonStar,
  MapPin,
  Utensils,
  BedDouble,
  House,
  Sparkles,
} from "lucide-react";

import type {
  MappedTripDay,
} from "../utils/event-trip-itinerary.mapper";

import {
  formatTripLabel,
} from "../utils/event-trip-itinerary.mapper";

// ======================================================
// COMPONENT PROPS
// ======================================================

type EventTripDayCardProps = {
  day: MappedTripDay;
  isOpen: boolean;
  onToggle: () => void;
};

// ======================================================
// REUSABLE IMAGE COMPONENT
// ======================================================

type TripImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
};

function TripImage({
  src,
  alt,
  className = "",
}: TripImageProps) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const hasImage =
    Boolean(src) && failedImage !== src;

  return (
    <div
      className={`relative overflow-hidden bg-[#F4F1ED] ${className}`}
    >
      {hasImage && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailedImage(src)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">

          <ImageOff
            size={26}
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-[#B5AEA7]"
          />

        </div>
      )}
    </div>
  );
}

// ======================================================
// REUSABLE SUMMARY CHIP
// ======================================================

function TripChip({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-[9px] bg-[#F3F0EA] px-2.5 py-1.5 text-[12px] leading-4 font-semibold wrap-break-word text-[#66615B]">

      {children}

    </span>
  );
}

// ======================================================
// DAY EXPERIENCE COMPONENT
// ======================================================

function DayExperience({
  day,
}: {
  day: MappedTripDay;
}) {
  return (
    <div className="min-w-0 space-y-5">

      {/* ==============================================
          DAY SECTION HEADING
      ============================================== */}

      <div className="flex items-center gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#FFF3DA]">

          <Sun
            size={24}
            strokeWidth={1.8}
            className="text-[#D99228]"
          />

        </div>

        <div className="min-w-0">

          <h4 className="text-[18px] leading-tight font-extrabold text-[#202020] lg:text-[20px]">

            Day experience

          </h4>

          <p className="mt-1 text-[12px] text-[#908B85]">

            Activities & scheduled stops

          </p>

        </div>

      </div>

      {/* ==============================================
          RESPONSIVE DAY TIMELINE
      ============================================== */}

      {day.stops.length > 0 && (
        <div className="relative">

          {day.stops.map((stop, index) => (
            <div
              key={stop.id}
              className="relative flex min-w-0 gap-3 pb-4 last:pb-0"
            >

              {/* ======================================
                  TIMELINE CONNECTOR
              ====================================== */}

              {index < day.stops.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-[48px] bottom-0 left-[31px] border-l-2 border-dashed border-[#F3B0C4]"
                />
              )}

              {/* ======================================
                  ACTIVITY ICON AND TIME
              ====================================== */}

              <div className="relative z-10 flex w-[64px] shrink-0 flex-col items-center">

                <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[15px] bg-[#E9EEFF] text-[23px]">

                  {stop.icon || "📍"}

                </div>

                {stop.timeLabel && (
                  <span className="mt-1.5 bg-white px-1 text-center text-[11px] leading-4 font-bold text-[#66615B]">

                    {stop.timeLabel}

                  </span>
                )}

              </div>

              {/* ======================================
                  RESPONSIVE ACTIVITY CARD

                  MOBILE:
                  CONTENT TOP + IMAGE BOTTOM

                  DESKTOP:
                  CONTENT LEFT + IMAGE RIGHT
              ====================================== */}

              <div
                className={`flex min-w-0 flex-1 flex-col gap-3 rounded-[18px] p-3 @min-[850px]:flex-row @min-[850px]:items-center @min-[850px]:justify-between @min-[850px]:p-4 ${
                  stop.photoUrl
                    ? "bg-[#FDF5F7]"
                    : "border border-[#F1EEEA] bg-white"
                }`}
              >

                {/* ====================================
                    ACTIVITY CONTENT
                ==================================== */}

                <div className="min-w-0 flex-1">

                  {/* ACTIVITY TITLE */}

                  <h5 className="text-[17px] leading-tight font-extrabold wrap-break-word text-[#202020] lg:text-[19px]">

                    {stop.title}

                  </h5>

                  {/* ACTIVITY DESCRIPTION */}

                  {stop.description && (
                    <p className="mt-1.5 text-[13px] leading-5 wrap-break-word text-[#908B85] lg:text-[14px]">

                      {stop.description}

                    </p>
                  )}

                  {/* ACTIVITY LOCATION */}

                  {stop.location && (
                    <div className="mt-2 flex items-start gap-1.5">

                      <MapPin
                        size={14}
                        className="mt-0.5 shrink-0 text-[#D63260]"
                      />

                      <span className="min-w-0 text-[12px] leading-5 font-medium wrap-break-word text-[#D63260]">

                        {stop.location}

                      </span>

                    </div>
                  )}

                  {/* ACTIVITY TAG */}

                  {stop.tag && (
                    <span className="mt-2.5 inline-flex max-w-full rounded-[9px] bg-[#FCE4EB] px-2.5 py-1 text-[11px] font-bold wrap-break-word text-[#C8325B]">

                      {formatTripLabel(stop.tag)}

                    </span>
                  )}

                </div>

                {/* ====================================
                    ACTIVITY PHOTO
                ==================================== */}

                {stop.photoUrl && (
                  <TripImage
                    src={stop.photoUrl}
                    alt={stop.title}
                    className="aspect-[16/9] w-full shrink-0 rounded-[13px] @min-[850px]:aspect-auto @min-[850px]:h-[120px] @min-[850px]:w-[155px] @min-[1100px]:h-[135px] @min-[1100px]:w-[195px]"
                  />
                )}

              </div>

            </div>
          ))}

        </div>
      )}

      {/* ==============================================
          EMPTY ACTIVITIES
      ============================================== */}

      {day.stops.length === 0 &&
        day.games.length === 0 && (
          <div className="rounded-[16px] border border-dashed border-[#EAE6E2] bg-[#FDFDFC] p-5 text-center text-[13px] text-[#908B85]">

            No scheduled activities provided.

          </div>
        )}

      {/* ==============================================
          TODAY'S GAMES
      ============================================== */}

      {day.games.length > 0 && (
        <div className="space-y-3">

          <div className="flex items-center gap-2">

            <span className="text-[21px]">
              🎲
            </span>

            <h4 className="text-[17px] font-extrabold text-[#202020]">

              Today&apos;s games

            </h4>

          </div>

          <div className="grid grid-cols-1 gap-3">

            {day.games.map((game) => (
              <div
                key={game.id}
                className="flex min-w-0 items-start gap-3 rounded-[18px] border border-[#F7E0E8] bg-[#FDF5F7] p-4"
              >

                {/* GAME ICON */}

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#FCE4EB] text-[23px]">

                  {game.icon || "🎲"}

                </div>

                {/* GAME DETAILS */}

                <div className="min-w-0 flex-1">

                  <h5 className="text-[16px] font-bold wrap-break-word text-[#202020]">

                    {game.name}

                  </h5>

                  {game.howItPlays && (
                    <p className="mt-1 text-[13px] leading-5 wrap-break-word text-[#716D67]">

                      {game.howItPlays}

                    </p>
                  )}

                  {game.whyItWorks && (
                    <p className="mt-2 text-[12px] leading-5 wrap-break-word text-[#C8325B]">

                      💗 {game.whyItWorks}

                    </p>
                  )}

                </div>

              </div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}

// ======================================================
// NIGHT EXPERIENCE COMPONENT
// ======================================================

function NightExperience({
  day,
}: {
  day: MappedTripDay;
}) {
  const isReturnHome =
    day.nightType === "RETURN_HOME";

  const stay = day.stay;

  const nightTitle =
    day.nightTitle ||
    stay?.stayName ||
    "";

  const stayPhotos = Array.from(
    new Set(
      (stay?.photos ?? []).filter(Boolean),
    ),
  );

  const stayAmenities = Array.from(
    new Set(
      (stay?.amenities ?? []).filter(Boolean),
    ),
  );

  if (!nightTitle && !isReturnHome) {
    return null;
  }

  return (
    <div className="min-w-0 space-y-4">

      {/* ==============================================
          NIGHT SECTION HEADING
      ============================================== */}

      <div className="flex items-center gap-3">

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${
            isReturnHome
              ? "bg-[#E7F7EF]"
              : "bg-[#E7EBFC]"
          }`}
        >

          {isReturnHome ? (
            <House
              size={23}
              strokeWidth={1.8}
              className="text-[#187D43]"
            />
          ) : (
            <MoonStar
              size={24}
              strokeWidth={1.8}
              className="text-[#626BB0]"
            />
          )}

        </div>

        <div className="min-w-0">

          <h4 className="text-[18px] leading-tight font-extrabold text-[#202020] lg:text-[20px]">

            {isReturnHome
              ? "Return journey"
              : "Night experience"}

          </h4>

          <p className="mt-1 text-[12px] text-[#908B85]">

            {isReturnHome
              ? "End of your trip"
              : "Rest & accommodation"}

          </p>

        </div>

      </div>

      {/* ==============================================
          RETURN HOME CARD
      ============================================== */}

      {isReturnHome ? (

        <div className="rounded-[20px] border border-[#D7F0E1] bg-[#E7F7EF] p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-white/80 text-[25px]">

              🏠

            </div>

            <div className="min-w-0">

              <p className="text-[11px] font-bold tracking-wide text-[#397C59]">

                DAY {day.dayNumber} · RETURN

              </p>

              <h5 className="mt-1 text-[18px] font-extrabold text-[#187D43]">

                Return home

              </h5>

            </div>

          </div>

        </div>

      ) : (

        /* ============================================
           NIGHT ACCOMMODATION CARD
        ============================================ */

        <div className="min-w-0 overflow-hidden rounded-[20px] border border-[#D8E0FF] bg-[#F2F4FD]">

          <div className="p-3 sm:p-4">

            {/* ========================================
                NIGHT TITLE AND INFORMATION
            ======================================== */}

            <div className="flex items-start gap-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-white/80 text-[24px]">

                {day.nightIcon || "🌙"}

              </div>

              <div className="min-w-0 flex-1">

                <p className="text-[11px] font-bold tracking-[0.5px] text-[#777FA8]">

                  NIGHT {day.dayNumber}

                </p>

                <h5 className="mt-1 text-[19px] leading-tight font-extrabold wrap-break-word text-[#202020]">

                  {nightTitle}

                </h5>

                {/* STAY AREA */}

                {stay?.area && (
                  <div className="mt-1.5 flex items-start gap-1">

                    <MapPin
                      size={13}
                      className="mt-0.5 shrink-0 text-[#777FA8]"
                    />

                    <p className="text-[12px] leading-5 font-medium wrap-break-word text-[#777FA8]">

                      {stay.area}

                    </p>

                  </div>
                )}

                {/* STAY TAGLINE */}

                {stay?.tagline && (
                  <p className="mt-1.5 text-[13px] leading-5 wrap-break-word text-[#908B85]">

                    {stay.tagline}

                  </p>
                )}

              </div>

            </div>

            {/* ========================================
                STAY PHOTOS
            ======================================== */}

            {stayPhotos.length > 0 && (
              <div className="mt-4 space-y-2">

                {/* MAIN STAY IMAGE */}

                <TripImage
                  src={stayPhotos[0]}
                  alt={nightTitle}
                  className="aspect-[16/9] w-full rounded-[14px] @min-[850px]:aspect-auto @min-[850px]:h-[185px] @min-[1100px]:h-[210px]"
                />

                {/* ADDITIONAL STAY IMAGES */}

                {stayPhotos.length > 1 && (
                  <div className="grid grid-cols-3 gap-2">

                    {stayPhotos
                      .slice(1)
                      .map((photo, index) => (
                        <TripImage
                          key={`${photo}-${index}`}
                          src={photo}
                          alt={`${nightTitle} photo ${index + 2}`}
                          className="aspect-[4/3] w-full rounded-[10px]"
                        />
                      ))}

                  </div>
                )}

              </div>
            )}

            {/* ========================================
                CHECK-IN AND CHECK-OUT
            ======================================== */}

            {(stay?.checkIn || stay?.checkOut) && (
              <div
                className={`mt-3 grid gap-2 ${
                  stay?.checkIn && stay?.checkOut
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
              >

                {/* CHECK-IN */}

                {stay?.checkIn && (
                  <div className="min-w-0 rounded-[13px] bg-white/85 p-3">

                    <p className="text-[11px] font-medium text-[#908B85]">

                      Check-in

                    </p>

                    <p className="mt-1 text-[16px] font-extrabold wrap-break-word text-[#202020]">

                      {stay.checkIn}

                    </p>

                  </div>
                )}

                {/* CHECK-OUT */}

                {stay?.checkOut && (
                  <div className="min-w-0 rounded-[13px] bg-white/85 p-3">

                    <p className="text-[11px] font-medium text-[#908B85]">

                      Check-out

                    </p>

                    <p className="mt-1 text-[16px] font-extrabold wrap-break-word text-[#202020]">

                      {stay.checkOut}

                    </p>

                  </div>
                )}

              </div>
            )}

            {/* ========================================
                STAY AMENITIES
            ======================================== */}

            {stayAmenities.length > 0 && (
              <div className="mt-4">

                <div className="mb-3 flex items-center gap-2">

                  <BedDouble
                    size={17}
                    strokeWidth={1.8}
                    className="text-[#626BB0]"
                  />

                  <h6 className="text-[14px] font-bold text-[#202020]">

                    Stay amenities

                  </h6>

                </div>

                <div className="grid grid-cols-2 gap-2">

                  {stayAmenities.map(
                    (amenity, index) => (
                      <div
                        key={`${amenity}-${index}`}
                        className="flex min-h-[34px] min-w-0 items-center rounded-[9px] bg-white/85 px-2.5 py-2 text-[12px] leading-4 font-medium wrap-break-word text-[#66615B]"
                      >

                        {amenity}

                      </div>
                    ),
                  )}

                </div>

              </div>
            )}

          </div>

        </div>

      )}

    </div>
  );
}

// ======================================================
// DAY ADDITIONAL INFORMATION
//
// DISPLAY BELOW NIGHT SECTION ON DESKTOP
// ======================================================

function DayAdditionalInfo({
  day,
}: {
  day: MappedTripDay;
}) {
  if (!day.meals.length && !day.level) {
    return null;
  }

  return (
    <div className="min-w-0 space-y-3">

      {/* ==============================================
          MEALS INCLUDED
      ============================================== */}

      {day.meals.length > 0 && (
        <div className="rounded-[18px] border border-[#EAE6E2] bg-white p-4">

          <div className="flex items-center gap-2.5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#FFF3DA]">

              <Utensils
                size={19}
                strokeWidth={1.8}
                className="text-[#D99228]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h4 className="text-[15px] font-extrabold text-[#202020]">

                Meals included

              </h4>

              <p className="mt-0.5 text-[11px] text-[#908B85]">

                {day.mealCount}{" "}
                {day.mealCount === 1
                  ? "meal"
                  : "meals"}{" "}
                included

              </p>

            </div>

          </div>

          <div className="mt-3 flex flex-wrap gap-2">

            {day.meals.map((meal, index) => (
              <TripChip key={`${meal}-${index}`}>

                {meal}

              </TripChip>
            ))}

          </div>

        </div>
      )}

      {/* ==============================================
          ACTIVITY LEVEL
      ============================================== */}

      {day.level && (
        <div className="flex min-w-0 items-center justify-between gap-3 rounded-[15px] border border-[#EAE6E2] bg-[#F8F6F2] p-3">

          <div className="flex min-w-0 items-center gap-2">

            <span className="shrink-0 text-[19px]">

              🥾

            </span>

            <span className="text-[13px] font-semibold text-[#716D67]">

              Activity level

            </span>

          </div>

          <span className="rounded-[8px] bg-white px-3 py-1.5 text-[12px] font-extrabold wrap-break-word text-[#202020]">

            {day.level}

          </span>

        </div>
      )}

    </div>
  );
}

// ======================================================
// TODAY'S HIGHLIGHTS COMPONENT
// ======================================================

function DayHighlights({
  day,
}: {
  day: MappedTripDay;
}) {
  const photos = Array.from(
    new Set(
      (day.highlightPhotos ?? []).filter(Boolean),
    ),
  );

  if (photos.length === 0) {
    return null;
  }

  return (
    <div className="min-w-0 rounded-[20px] border border-[#EAE6E2] bg-white p-3 sm:p-4 lg:p-5">

      {/* ==============================================
          HIGHLIGHTS HEADER
      ============================================== */}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

        <div className="flex items-center gap-2">

          <Sparkles
            size={21}
            strokeWidth={1.8}
            className="text-[#E9A44B]"
          />

          <h4 className="text-[17px] font-extrabold text-[#202020] lg:text-[19px]">

            Today&apos;s highlights

          </h4>

        </div>

        <span className="text-[12px] font-medium text-[#908B85]">

          {photos.length}{" "}
          {photos.length === 1
            ? "photo"
            : "photos"}

        </span>

      </div>

      {/* ==============================================
          RESPONSIVE HIGHLIGHTS GALLERY
      ============================================== */}

      <div
        className={`grid gap-2 overflow-hidden rounded-[15px] ${
          photos.length === 1
            ? "grid-cols-1"
            : photos.length === 2
              ? "grid-cols-2"
              : "grid-cols-2 sm:grid-cols-4"
        }`}
      >

        {photos.map((photo, index) => (
          <a
            key={`${photo}-${index}`}
            href={photo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View highlight photo ${index + 1}`}
            className={`relative block min-w-0 overflow-hidden rounded-[10px] ${
              index === 0 && photos.length >= 5
                ? "col-span-2 sm:row-span-2"
                : ""
            }`}
          >

            <TripImage
              src={photo}
              alt={`${day.headline} highlight ${index + 1}`}
              className={`w-full ${
                photos.length === 1
                  ? "aspect-[16/9] max-h-[360px]"
                  : index === 0 && photos.length >= 5
                    ? "aspect-[16/9] sm:h-full sm:min-h-[240px]"
                    : "aspect-[4/3]"
              }`}
            />

          </a>
        ))}

      </div>

    </div>
  );
}

// ======================================================
// MAIN TRIP DAY ACCORDION CARD
// ======================================================

export default function EventTripDayCard({
  day,
  isOpen,
  onToggle,
}: EventTripDayCardProps) {
  // ====================================================
  // ACCESSIBILITY IDS
  // ====================================================

  const panelId = useId();

  const headingId = useId();

  // ====================================================
  // DYNAMIC DISPLAY CONDITIONS
  // ====================================================

  const hasNightInformation = Boolean(
    day.nightTitle ||
    day.stay ||
    day.nightType === "RETURN_HOME",
  );

  const hasAdditionalInformation = Boolean(
    day.meals.length ||
    day.level,
  );

  const hasRightColumn =
    hasNightInformation ||
    hasAdditionalInformation;

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <article
      className={`@container w-full min-w-0 overflow-hidden rounded-[24px] border bg-white shadow-[0_5px_18px_rgba(0,0,0,0.04)] transition-colors duration-300 ${
        isOpen
          ? "border-[#F2B4C5]"
          : "border-[#EAE6E2]"
      }`}
    >

      {/* ==============================================
          DAY ACCORDION HEADER
      ============================================== */}

      <button
        type="button"
        id={headingId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className={`flex w-full cursor-pointer items-center gap-3 p-3 text-left transition-colors duration-300 sm:gap-4 sm:p-4 lg:gap-5 lg:p-5 ${
          isOpen
            ? "bg-[#FDF5F7]"
            : "bg-white hover:bg-[#FDF9FA]"
        }`}
      >

        {/* ============================================
            DAY COVER IMAGE
        ============================================ */}

        <TripImage
          src={day.photoUrl}
          alt={day.headline}
          className="h-[76px] w-[76px] shrink-0 rounded-[17px] sm:h-[90px] sm:w-[90px] lg:h-[100px] lg:w-[135px]"
        />

        {/* ============================================
            DAY HEADER CONTENT
        ============================================ */}

        <div className="min-w-0 flex-1">

          {/* DAY NUMBER AND DATE */}

          <p className="text-[12px] font-bold tracking-[0.6px] text-[#D63260] lg:text-[13px]">

            DAY {String(day.dayNumber).padStart(2, "0")}

            {day.dateLabel &&
              ` · ${day.dateLabel}`}

          </p>

          {/* DAY HEADLINE */}

          <h3 className="mt-1 text-[18px] leading-tight font-extrabold wrap-break-word text-[#202020] md:text-[22px] lg:text-[24px]">

            {day.headline}

          </h3>

          {/* ==========================================
              DYNAMIC DAY SUMMARY CHIPS
          ========================================== */}

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">

            {/* STOP COUNT */}

            {day.stopCount > 0 && (
              <TripChip>

                📍 {day.stopCount}{" "}

                {day.stopCount === 1
                  ? "stop"
                  : "stops"}

              </TripChip>
            )}

            {/* GAME COUNT */}

            {day.gameCount > 0 && (
              <TripChip>

                🎲 {day.gameCount}{" "}

                {day.gameCount === 1
                  ? "game"
                  : "games"}

              </TripChip>
            )}

            {/* MEAL COUNT */}

            {day.mealCount > 0 && (
              <TripChip>

                🍽️ {day.mealCount}{" "}

                {day.mealCount === 1
                  ? "meal"
                  : "meals"}

              </TripChip>
            )}

            {/* NIGHT INFORMATION */}

            {(day.nightTitle ||
              day.stay?.stayName) && (
              <TripChip>

                {day.nightIcon || "🌙"}{" "}

                {day.nightTitle ||
                  day.stay?.stayName}

              </TripChip>
            )}

          </div>

        </div>

        {/* ============================================
            EXPAND / COLLAPSE BUTTON
        ============================================ */}

        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 lg:h-12 lg:w-12 ${
            isOpen
              ? "bg-linear-to-br from-[#EE4D78] to-[#C8325B] text-white"
              : "bg-[#F3F0EA] text-[#202020]"
          }`}
        >

          {isOpen ? (
            <Minus
              size={22}
              strokeWidth={3}
              aria-hidden="true"
            />
          ) : (
            <Plus
              size={22}
              strokeWidth={3}
              aria-hidden="true"
            />
          )}

        </span>

      </button>

      {/* ==============================================
          EXPANDED DAY CONTENT
      ============================================== */}

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headingId}
          className="border-t border-[#F7E8ED] bg-white"
        >

          {/* ==========================================
              RESPONSIVE MAIN GRID

              MOBILE / TABLET:
              SINGLE COLUMN

              LAPTOP / PC:
              DAY 65% + NIGHT 35%

              NO RIGHT COLUMN DATA:
              DAY USES FULL WIDTH
          ========================================== */}

          <div
            className={`grid min-w-0 grid-cols-1 items-start gap-5 p-4 sm:p-5 @min-[1100px]:p-6 ${
              hasRightColumn
                ? "@min-[850px]:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] @min-[850px]:gap-6"
                : ""
            }`}
          >

            {/* ========================================
                LEFT SIDE - DAY EXPERIENCE
            ======================================== */}

            <div className="min-w-0">

              <DayExperience day={day} />

            </div>

            {/* ========================================
                RIGHT SIDE - NIGHT EXPERIENCE

                NO FULL HEIGHT BACKGROUND
                NO STRETCHED EMPTY COLUMN
            ======================================== */}

            {hasRightColumn && (
              <div className="min-w-0 space-y-4">

                {/* NIGHT ACCOMMODATION */}

                {hasNightInformation && (
                  <NightExperience day={day} />
                )}

                {/* MEALS AND ACTIVITY LEVEL */}

                {hasAdditionalInformation && (
                  <DayAdditionalInfo day={day} />
                )}

              </div>
            )}

          </div>

          {/* ==========================================
              FULL WIDTH HIGHLIGHTS GALLERY
          ========================================== */}

          {day.highlightPhotos.length > 0 && (
            <div className="border-t border-[#EAE6E2] p-4 sm:p-5 @min-[1100px]:p-6">

              <DayHighlights day={day} />

            </div>
          )}

        </div>
      )}

    </article>
  );
}
