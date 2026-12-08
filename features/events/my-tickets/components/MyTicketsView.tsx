"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  ChevronLeft,
  ChevronRight,
  Ticket,
  AlertCircle,
  Loader2,
} from "lucide-react";

import MyTicketCard from "./MyTicketCard";
import TicketQRModal from "./TicketQRModal";

import { getMyTickets } from "../services/myTickets.service";

import type {
  MyTicketsTab,
  MyTicketsData,
  MyTicketItem,
} from "../types/myTickets.types";

const TABS: {
  label: string;
  value: MyTicketsTab;
}[] = [
  {
    label: "Upcoming",
    value: "upcoming",
  },
  {
    label: "Past",
    value: "past",
  },
  {
    label: "Waitlist",
    value: "waitlist",
  },
  {
    label: "Cancelled",
    value: "cancelled",
  },
];

const EMPTY_MESSAGES: Record<MyTicketsTab, string> = {
  upcoming: "You have no upcoming bookings.",
  past: "You have no past bookings.",
  waitlist: "You are not on any event waitlist.",
  cancelled: "You have no cancelled bookings.",
};

export default function MyTicketsView() {
  const [tab, setTab] =
    useState<MyTicketsTab>("upcoming");

  const [category, setCategory] =
    useState("all");

  const [page, setPage] = useState(1);

  const [data, setData] =
    useState<MyTicketsData | null>(null);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(true);

  const [retry, setRetry] = useState(0);

  const [categories, setCategories] = useState<
    {
      value: string;
      label: string;
      icon: string | null;
    }[]
  >([]);

  const [selectedTicket, setSelectedTicket] =
    useState<MyTicketItem | null>(null);

  // ==========================================
  // FETCH MY TICKETS
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchTickets = async () => {
      try {
        const result = await getMyTickets({
          tab,
          category,
          page,
          limit: 20,
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        setData(result);

        // Retain categories returned by the API.

        if (category === "all") {
          setCategories((previous) => {
            const categoryMap = new Map(
              previous.map((item) => [
                item.value,
                item,
              ]),
            );

            result.items.forEach((item) => {
              if (item.category) {
                categoryMap.set(
                  item.category.value,
                  {
                    value: item.category.value,
                    label: item.category.label,
                    icon: item.category.icon,
                  },
                );
              }
            });

            return Array.from(
              categoryMap.values(),
            );
          });
        }

        setLoading(false);
      } catch (error: unknown) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Unable to load tickets.",
        );

        setLoading(false);
      }
    };

    void fetchTickets();

    return () => controller.abort();
  }, [tab, category, page, retry]);

  // ==========================================
  // TAB CHANGE
  // ==========================================

  const handleTabChange = (
    nextTab: MyTicketsTab,
  ) => {
    if (nextTab === tab) return;

    setLoading(true);
    setError("");
    setPage(1);
    setCategory("all");
    setTab(nextTab);
  };

  // ==========================================
  // CATEGORY CHANGE
  // ==========================================

  const handleCategoryChange = (
    nextCategory: string,
  ) => {
    if (nextCategory === category) return;

    setLoading(true);
    setError("");
    setPage(1);
    setCategory(nextCategory);
  };

  // ==========================================
  // PAGINATION
  // ==========================================

  const handlePageChange = (
    nextPage: number,
  ) => {
    if (nextPage < 1 || nextPage === page) {
      return;
    }

    setLoading(true);
    setError("");
    setPage(nextPage);
  };

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setRetry((previous) => previous + 1);
  };

  const handleCloseQR = useCallback(() => {
    setSelectedTicket(null);
  }, []);

  const items = data?.items ?? [];

  const categoryOptions = [
    {
      value: "all",
      label: "All",
      icon: null,
    },
    ...categories,
  ];

  return (
    <main className="min-h-[calc(100dvh-76px)] w-full bg-[#F5F3EF]">

      <div className="mx-auto w-full max-w-[1280px] px-3 pb-10 pt-6 sm:px-5 lg:px-6 lg:pt-8">

        {/* PAGE HEADER */}

        <div className="relative mb-5 flex items-center justify-center">

          <Link
            href="/events"
            aria-label="Back to events"
            className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE5DF] bg-white text-[#202020] transition hover:bg-[#EEE9E3]"
          >
            <ChevronLeft size={24} />
          </Link>

          <div className="text-center">

            <h1 className="text-[24px] font-bold tracking-tight text-[#202020] sm:text-[28px]">
              My Tickets
            </h1>

            <p className="mt-1 text-[12px] text-[#908B85]">
              Manage your bookings and experiences
            </p>

          </div>

        </div>

        {/* TABS */}

        <div className="flex items-center gap-5 overflow-x-auto rounded-t-[16px] border-b border-[#EAE5DF] bg-white px-4 [scrollbar-width:none] sm:gap-8">

          {TABS.map((item) => {
            const active = tab === item.value;

            const count =
              data?.counts[item.value];

            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  handleTabChange(item.value)
                }
                className={`relative flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap py-4 text-[13px] font-bold transition sm:text-[15px] ${
                  active
                    ? "text-[#202020]"
                    : "text-[#908B85]"
                }`}
              >

                {item.label}

                {count !== undefined && (
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold ${
                      active
                        ? "bg-[#FFE8EF] text-[#D43D69]"
                        : "bg-[#F3F0EB] text-[#908B85]"
                    }`}
                  >
                    {count}
                  </span>
                )}

                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#EE4D78]" />
                )}

              </button>
            );
          })}

        </div>

        {/* CATEGORY FILTERS */}

        <div className="flex items-center gap-2 overflow-x-auto py-4 [scrollbar-width:none]">

          {categoryOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={
                category === item.value
              }
              onClick={() =>
                handleCategoryChange(item.value)
              }
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
                category === item.value
                  ? "border-[#202020] bg-[#202020] text-white"
                  : "border-[#EAE5DF] bg-white text-[#706B66] hover:bg-[#F9F7F4]"
              }`}
            >

              {item.icon && (
                <span>{item.icon}</span>
              )}

              {item.label}

            </button>
          ))}

        </div>

        {/* LOADING */}

        {loading ? (
          <div className="space-y-4">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-[24px] bg-white p-4"
              >

                <div className="flex gap-4">

                  <div className="h-[90px] w-[90px] shrink-0 rounded-2xl bg-[#EEEAE5]" />

                  <div className="flex flex-1 flex-col gap-3 pt-2">

                    <div className="h-3 w-[130px] rounded bg-[#EEEAE5]" />

                    <div className="h-5 w-[60%] rounded bg-[#EEEAE5]" />

                    <div className="h-3 w-[40%] rounded bg-[#EEEAE5]" />

                  </div>

                </div>

                <div className="mt-4 h-[46px] rounded-full bg-[#EEEAE5]" />

              </div>
            ))}

          </div>
        ) : error ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[24px] bg-white p-6 text-center">

            <AlertCircle
              size={40}
              className="text-[#D43D69]"
            />

            <h2 className="mt-4 text-[19px] font-bold text-[#202020]">
              Unable to load tickets
            </h2>

            <p className="mt-2 text-[13px] text-[#908B85]">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-5 flex cursor-pointer items-center gap-2 rounded-full bg-[#202020] px-6 py-3 text-[13px] font-bold text-white"
            >
              <Loader2 size={15} />
              Try again
            </button>

          </div>
        ) : items.length === 0 ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[24px] border border-[#EEEAE5] bg-white p-6 text-center">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF0F4] text-[#D43D69]">
              <Ticket size={36} />
            </div>

            <h2 className="mt-4 text-[20px] font-bold text-[#202020]">
              No tickets found
            </h2>

            <p className="mt-2 text-[14px] text-[#908B85]">
              {category === "all"
                ? EMPTY_MESSAGES[tab]
                : "No bookings in this category."}
            </p>

            <Link
              href="/events"
              className="mt-5 rounded-full bg-[#D43D69] px-6 py-3 text-[13px] font-bold text-white"
            >
              Explore events
            </Link>

          </div>
        ) : (
          <div className="space-y-4">

            {items.map((item) => (
              <MyTicketCard
                key={item.bookingId}
                item={item}
                tab={tab}
                onShowQR={setSelectedTicket}
              />
            ))}

          </div>
        )}

        {/* PAGINATION */}

        {!loading &&
          !error &&
          data &&
          (page > 1 ||
            data.pagination.hasMore) && (
            <div className="mt-6 flex items-center justify-center gap-4">

              <button
                type="button"
                disabled={page === 1}
                onClick={() =>
                  handlePageChange(page - 1)
                }
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#EAE5DF] bg-white disabled:opacity-30"
                aria-label="Previous page"
              >
                <ChevronLeft size={20} />
              </button>

              <span className="text-[13px] font-bold text-[#706B66]">
                Page {page}
              </span>

              <button
                type="button"
                disabled={!data.pagination.hasMore}
                onClick={() =>
                  handlePageChange(page + 1)
                }
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#EAE5DF] bg-white disabled:opacity-30"
                aria-label="Next page"
              >
                <ChevronRight size={20} />
              </button>

            </div>
          )}

      </div>

      {/* QR POPUP */}

      {selectedTicket && (
        <TicketQRModal
          key={selectedTicket.bookingId}
          item={selectedTicket}
          onClose={handleCloseQR}
        />
      )}

    </main>
  );
}