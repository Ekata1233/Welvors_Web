
import type {
  CategoryFilterOption,
  CategoryEventFilters,
} from "../types/categoryEvents.types";

export const CATEGORY_EVENTS_PAGE_LIMIT = 20;

export const DEFAULT_CATEGORY_FILTERS: CategoryEventFilters = {
  when: "any",
  budget: "any",
};

export const CATEGORY_FILTER_OPTIONS: CategoryFilterOption[] = [
  {
    key: "all",
    label: "All dates",
    when: "any",
    budget: "any",
  },
  {
    key: "weekdays",
    label: "Weekdays",
    when: "weekdays",
    budget: "any",
  },
  {
    key: "weekend",
    label: "This weekend",
    when: "weekend",
    budget: "any",
  },
  {
    key: "under_1000",
    label: "Under ₹1,000",
    when: "any",
    budget: "under_1000",
  },
];
