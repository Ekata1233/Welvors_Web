export type MyTicketsTab =
  | "upcoming"
  | "past"
  | "waitlist"
  | "cancelled";

export interface MyTicketsCounts {
  upcoming: number;
  past: number;
  waitlist: number;
  cancelled: number;
}

export interface MyTicketCategory {
  id: string;
  label: string;
  value: string;
  icon: string | null;
}

export interface MyTicketLocation {
  type: string;
  name: string | null;
  address: string | null;
}

export interface MyTicketItem {
  eventId: string;
  eventDateId: string;
  title: string;
  imageUrl: string | null;

  category: MyTicketCategory | null;

  eventDurationType: "SINGLE_DAY" | "MULTI_DAY";

  startDateTime: string;
  endDateTime: string;
  timezone: string;

  location: MyTicketLocation | null;

  bookingId: string;
  status: string;

  ticketCount: number;
  ticketAmount: number;
  paidAmount: number;
  currency: string;
}

export interface MyTicketsPagination {
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
}

export interface MyTicketsData {
  tab: MyTicketsTab;
  category: string;
  counts: MyTicketsCounts;
  items: MyTicketItem[];
  pagination: MyTicketsPagination;
}

export interface MyTicketsApiResponse {
  success: boolean;
  message?: string;
  data: MyTicketsData;
}

export interface GetMyTicketsParams {
  tab?: MyTicketsTab;
  category?: string;
  page?: number;
  limit?: number;
  signal?: AbortSignal;
}