"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_EVENT_CITY } from "../constants/event.constants";

const LOCATION_STORAGE_KEY = "welvors_event_city";
const LOCATION_CHANGE_EVENT = "welvors-location-change";

function subscribeToLocation(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCATION_CHANGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCATION_CHANGE_EVENT, callback);
  };
}

let unsavedCity: string | undefined;

function getStoredCity() {
  if (unsavedCity) return unsavedCity;
  try {
    return (
      localStorage.getItem(LOCATION_STORAGE_KEY) ||
      DEFAULT_EVENT_CITY
    );
  } catch {
    return DEFAULT_EVENT_CITY;
  }
}

function getServerCity() {
  return DEFAULT_EVENT_CITY;
}

export function useEventCity() {
  return useSyncExternalStore(subscribeToLocation, getStoredCity, getServerCity);
}

export function setEventCity(city: string) {
  try {
    localStorage.setItem(LOCATION_STORAGE_KEY, city);
    unsavedCity = undefined;
  } catch {
    unsavedCity = city;
  }
  window.dispatchEvent(new Event(LOCATION_CHANGE_EVENT));
}
