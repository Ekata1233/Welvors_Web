"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import EventSearch from "./EventSearch";

const EventSearchContext = createContext("");

export function useEventSearch() {
  return useContext(EventSearchContext);
}

export default function EventSearchProvider({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState("");

  return (
    <EventSearchContext.Provider value={search}>
      <EventSearch onSearch={setSearch} />
      {children}
    </EventSearchContext.Provider>
  );
}
