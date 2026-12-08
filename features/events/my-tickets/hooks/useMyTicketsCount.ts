"use client";

import { useEffect, useState } from "react";

import { getToken } from "@/features/login/services/login.service";

import { getMyTickets } from "../services/myTickets.service";

export function useMyTicketsCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let controller: AbortController | undefined;

    const fetchCount = async () => {
      controller?.abort();

      const request = new AbortController();

      controller = request;

      if (!getToken()) {
        setCount(null);
        return;
      }

      try {
        const data = await getMyTickets({
          tab: "upcoming",
          category: "all",
          page: 1,
          limit: 20,
          signal: request.signal,
        });

        if (!request.signal.aborted) {
          setCount(data.counts.upcoming);
        }
      } catch {
        if (!request.signal.aborted) {
          setCount(null);
        }
      }
    };

    const refresh = () => {
      void fetchCount();
    };

    void fetchCount();

    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    window.addEventListener(
      "welvors-tickets-updated",
      refresh,
    );

    return () => {
      controller?.abort();

      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
      window.removeEventListener(
        "welvors-tickets-updated",
        refresh,
      );
    };
  }, []);

  return count;
}