
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type OrganizerHorizontalScrollProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export default function OrganizerHorizontalScroll({
  title,
  children,
  className = "",
}: OrganizerHorizontalScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] =
    useState(false);

  const [canScrollRight, setCanScrollRight] =
    useState(false);

  // ================= CHECK SCROLL POSITION =================

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    const updateScrollButtons = () => {
      const {
        scrollLeft,
        scrollWidth,
        clientWidth,
      } = container;

      setCanScrollLeft(scrollLeft > 2);

      setCanScrollRight(
        scrollLeft + clientWidth < scrollWidth - 2,
      );
    };

    updateScrollButtons();

    container.addEventListener(
      "scroll",
      updateScrollButtons,
      { passive: true },
    );

    const resizeObserver = new ResizeObserver(
      updateScrollButtons,
    );

    resizeObserver.observe(container);

    Array.from(container.children).forEach(
      (child) => resizeObserver.observe(child),
    );

    return () => {
      container.removeEventListener(
        "scroll",
        updateScrollButtons,
      );

      resizeObserver.disconnect();
    };
  }, [children]);

  // ================= SCROLL HANDLER =================

  const handleScroll = (
    direction: "left" | "right",
  ) => {
    const container = scrollRef.current;

    if (!container) return;

    const firstItem =
      container.firstElementChild;

    if (!firstItem) return;

    const gap =
      parseFloat(
        window.getComputedStyle(container).columnGap,
      ) || 0;

    const scrollAmount =
      firstItem.getBoundingClientRect().width + gap;

    container.scrollBy({
      left:
        direction === "left"
          ? -scrollAmount
          : scrollAmount,
      behavior: "smooth",
    });
  };

  const buttonClass =
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAE6E2] bg-white text-[#202020] transition-all duration-300 hover:border-[#EE527E] hover:bg-[#FDE4E9] hover:text-[#C5345D] disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADER ================= */}

      <div className="mb-4 flex items-center justify-between gap-3">

        <h2 className="text-[21px] leading-[28px] font-extrabold text-[#202020] sm:text-[24px]">
          {title}
        </h2>

        {(canScrollLeft || canScrollRight) && (
          <div className="flex shrink-0 items-center gap-2">

            <button
              type="button"
              aria-label={`Scroll ${title} left`}
              disabled={!canScrollLeft}
              onClick={() => handleScroll("left")}
              className={buttonClass}
            >
              <ChevronLeft
                size={19}
                strokeWidth={2.3}
              />
            </button>

            <button
              type="button"
              aria-label={`Scroll ${title} right`}
              disabled={!canScrollRight}
              onClick={() => handleScroll("right")}
              className={buttonClass}
            >
              <ChevronRight
                size={19}
                strokeWidth={2.3}
              />
            </button>

          </div>
        )}

      </div>

      {/* ================= SCROLL CONTAINER ================= */}

      <div
        ref={scrollRef}
        tabIndex={0}
        aria-label={title}
        className={`flex w-full min-w-0 snap-x snap-mandatory items-stretch overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
      >
        {children}
      </div>

    </section>
  );
}
