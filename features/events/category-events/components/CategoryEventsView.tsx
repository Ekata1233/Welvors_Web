
"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import {
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import CategoryHero from "../sections/CategoryHero";
import CategoryFilters from "../sections/CategoryFilters";
import CategoryEventsGrid from "../sections/CategoryEventsGrid";

import CategoryEventsSkeleton from "./CategoryEventsSkeleton";
import CategoryEventsEmpty from "./CategoryEventsEmpty";

import {
  getCategoryEvents,
} from "../services/categoryEvents.service";

import {
  getEventCategories,
} from "../../services/eventCategory.service";

import {
  CATEGORY_EVENTS_PAGE_LIMIT,
  CATEGORY_FILTER_OPTIONS,
} from "../constants/categoryEvents.constants";

import type {
  CategoryDetails,
  CategoryEventItem,
  CategoryEventsPagination,
  CategoryFilterKey,
} from "../types/categoryEvents.types";

interface CategoryEventsViewProps {
  categoryId: string;
}

interface EventsRequest {
  filter: CategoryFilterKey;
  page: number;
  retry: number;
}

interface EventsState {
  request: EventsRequest;
  items: CategoryEventItem[];
  pagination: CategoryEventsPagination | null;
  error: string;
}

export default function CategoryEventsView({
  categoryId,
}: CategoryEventsViewProps) {

  // ==========================================
  // CATEGORY STATE
  // ==========================================

  const [category, setCategory] =
    useState<CategoryDetails | null>(null);

  const [fallbackImage, setFallbackImage] =
    useState<string | null>(null);

  // ==========================================
  // REQUEST STATE
  // ==========================================

  const [request, setRequest] =
    useState<EventsRequest>({
      filter: "all",
      page: 1,
      retry: 0,
    });

  const [eventsState, setEventsState] =
    useState<EventsState | null>(null);

  const isCurrentRequest =
    eventsState?.request.filter === request.filter &&
    eventsState?.request.page === request.page &&
    eventsState?.request.retry === request.retry;

  const loading = !isCurrentRequest;

  const sameFilter =
    eventsState?.request.filter === request.filter;

  const isLoadingMore =
    loading && request.page > 1 && sameFilter;

  const events =
    sameFilter && eventsState
      ? eventsState.items
      : [];

  const pagination =
    sameFilter && eventsState
      ? eventsState.pagination
      : null;

  const error =
    isCurrentRequest
      ? eventsState?.error || ""
      : "";

  // ==========================================
  // FETCH CATEGORY DETAILS
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchCategory = async () => {
      try {
        const categories = await getEventCategories(
          1,
          20,
          controller.signal
        );

        if (controller.signal.aborted) return;

        const selectedCategory = categories.find(
          (item) => item.id === categoryId
        );

        if (selectedCategory) {
  setCategory((previous) => {
    if (previous) return previous;

    return {
      id: selectedCategory.id,
      label: selectedCategory.name,
      value: selectedCategory.id,
      imageUrl: selectedCategory.image,
      description: selectedCategory.description,
      icon: selectedCategory.icon,
    };
  });
}
      } catch (error: unknown) {
        if (
          axios.isCancel(error) ||
          controller.signal.aborted
        ) {
          return;
        }

        console.warn(
          "[CATEGORY DETAILS ERROR]",
          error
        );
      }
    };

    void fetchCategory();

    return () => {
      controller.abort();
    };
  }, [categoryId]);

  // ==========================================
  // FETCH CATEGORY EVENTS
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchEvents = async () => {
      try {
        const selectedFilter =
          CATEGORY_FILTER_OPTIONS.find(
            (item) => item.key === request.filter
          ) || CATEGORY_FILTER_OPTIONS[0];

        const response = await getCategoryEvents({
          categoryId,

          page: request.page,

          limit: CATEGORY_EVENTS_PAGE_LIMIT,

          when: selectedFilter.when,

          budget: selectedFilter.budget,

          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        const firstEvent = response.items[0];

        // Preserve category details during filter changes
        if (firstEvent?.category) {
          setCategory(firstEvent.category);
        }

        if (firstEvent?.coverPhoto) {
          setFallbackImage(
            (previous) =>
              previous || firstEvent.coverPhoto
          );
        }

        setEventsState((previous) => {
          const previousItems =
            request.page > 1 &&
            previous?.request.filter === request.filter
              ? previous.items
              : [];

          const combinedItems = [
            ...previousItems,
            ...response.items,
          ];

          // Prevent duplicate event cards
          const uniqueItems = Array.from(
            new Map(
              combinedItems.map((event) => [
                `${event.eventId}-${event.eventDateId}`,
                event,
              ])
            ).values()
          );

          return {
            request,
            items: uniqueItems,
            pagination: response.pagination,
            error: "",
          };
        });
      } catch (error: unknown) {
        if (
          axios.isCancel(error) ||
          controller.signal.aborted
        ) {
          return;
        }

        const message =
          error instanceof Error
            ? error.message
            : "Unable to load category events.";

        setEventsState((previous) => ({
          request,

          items:
            request.page > 1 &&
            previous?.request.filter === request.filter
              ? previous.items
              : [],

          pagination:
            request.page > 1 &&
            previous?.request.filter === request.filter
              ? previous.pagination
              : null,

          error: message,
        }));
      }
    };

    void fetchEvents();

    return () => {
      controller.abort();
    };
  }, [categoryId, request]);

  // ==========================================
  // CHANGE FILTER
  // ==========================================

  const handleFilterChange = (
    filter: CategoryFilterKey
  ) => {
    if (filter === request.filter) return;

    setRequest((previous) => ({
      filter,
      page: 1,
      retry: previous.retry + 1,
    }));
  };

  // ==========================================
  // RETRY REQUEST
  // ==========================================

  const handleRetry = () => {
    setRequest((previous) => ({
      ...previous,
      retry: previous.retry + 1,
    }));
  };

  // ==========================================
  // LOAD MORE EVENTS
  // ==========================================

  const handleLoadMore = () => {
    if (loading || !pagination?.hasNextPage) {
      return;
    }

    setRequest((previous) => ({
      ...previous,
      page: pagination.page + 1,
    }));
  };

  // ==========================================
  // INITIAL LOADING
  // ==========================================

  if (!eventsState && !category) {
    return <CategoryEventsSkeleton />;
  }

  // ==========================================
  // PAGE UI
  // ==========================================

  return (
    <main className="min-h-[75vh] w-full min-w-0 bg-white">

      {/* Full Width Category Hero */}
      <CategoryHero
        category={category}
        fallbackImage={fallbackImage}
      />

      {/* Main Content */}
      <div className="mx-auto w-full min-w-0 max-w-[1440px] px-4 pt-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">

        {/* Filter Buttons */}
        <div className="mb-6 sm:px-4">

          <CategoryFilters
            activeFilter={request.filter}
            onFilterChange={handleFilterChange}
          />

        </div>

        {/* Error State */}
        {error && (
          <div className="mb-6 flex flex-col items-center justify-center rounded-[20px] border border-red-100 bg-red-50 px-5 py-8 text-center">

            <AlertCircle
              size={30}
              className="mb-3 text-red-500"
            />

            <h3 className="text-[17px] font-bold text-[#202020]">
              Unable to load events
            </h3>

            <p
              role="alert"
              className="mt-2 text-[13px] text-red-600"
            >
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 cursor-pointer rounded-full bg-[#D43D69] px-5 py-2.5 text-[13px] font-bold text-white"
            >
              Try again
            </button>

          </div>
        )}

        {/* Filter Loading Skeleton */}
        {loading && !isLoadingMore && (
          <CategoryEventsSkeleton
            showHero={false}
            count={3}
          />
        )}

        {/* Empty State */}
        {!loading &&
          !error &&
          events.length === 0 && (
            <CategoryEventsEmpty
              isFiltered={request.filter !== "all"}
              onReset={() => handleFilterChange("all")}
            />
          )}

        {/* Event Cards */}
        {(!loading || isLoadingMore) &&
          events.length > 0 && (
            <CategoryEventsGrid events={events} />
          )}

        {/* Pagination */}
        {!error &&
          pagination?.hasNextPage &&
          events.length > 0 && (
            <div className="mt-8 flex justify-center">

              <button
                type="button"
                disabled={loading}
                onClick={handleLoadMore}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#EAE6E2] bg-white px-7 py-3 text-[14px] font-bold text-[#202020] shadow-sm transition hover:bg-[#F5F2EF] disabled:cursor-not-allowed disabled:opacity-60"
              >

                {isLoadingMore && (
                  <LoaderCircle
                    size={17}
                    className="animate-spin"
                  />
                )}

                {isLoadingMore
                  ? "Loading events..."
                  : "Load more events"}

              </button>

            </div>
          )}

      </div>

    </main>
  );
}
