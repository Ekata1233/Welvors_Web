
import type {
  EventDetailsApi,
} from "../../details/types/event-details.types";

import {
  mapEventPricingData,
} from "../../details/utils/event-details.mapper";

import type {
  CheckoutTicketOption,
  CheckoutTicketQuantities,
  CheckoutPricingSummary,
} from "../types/event-checkout.types";

// ======================================================
// GET EVENT TICKET OPTIONS
// ======================================================

export const mapCheckoutTicketOptions = (
  event: EventDetailsApi,
): CheckoutTicketOption[] => {

  const pricing = mapEventPricingData(event);

  const isCoupleEvent =
    event.eventDurationType === "MULTI_DAY" &&
    event.tripType === "COUPLES_TRIP" &&
    event.priceType === "PER_COUPLE";

  const isIndividualEvent =
    event.priceType === "PER_PERSON" &&
    event.tripType !== "COUPLES_TRIP";

  const options: CheckoutTicketOption[] = [];

  // ====================================================
  // MEN TICKET
  // ====================================================

  if (
    isIndividualEvent &&
    pricing.men.capacity !== null &&
    pricing.men.capacity > 0 &&
    pricing.men.price !== null
  ) {
    options.push({
      type: "MEN",
      title: "Men",
      icon: "👨",
      capacity: pricing.men.capacity,
      originalPrice:
        pricing.men.originalPrice ?? pricing.men.price,
      price: pricing.men.price,
      discountPercentage:
        pricing.men.discountPercentage ?? 0,
      guestsPerTicket: 1,
    });
  }

  // ====================================================
  // WOMEN TICKET
  // ====================================================

  if (
    isIndividualEvent &&
    pricing.women.capacity !== null &&
    pricing.women.capacity > 0 &&
    pricing.women.price !== null
  ) {
    options.push({
      type: "WOMEN",
      title: "Women",
      icon: "👩",
      capacity: pricing.women.capacity,
      originalPrice:
        pricing.women.originalPrice ?? pricing.women.price,
      price: pricing.women.price,
      discountPercentage:
        pricing.women.discountPercentage ?? 0,
      guestsPerTicket: 1,
    });
  }

  // ====================================================
  // OTHER TICKET
  // ====================================================

  if (
    isIndividualEvent &&
    pricing.other.capacity !== null &&
    pricing.other.capacity > 0 &&
    pricing.other.price !== null
  ) {
    options.push({
      type: "OTHER",
      title: "Other",
      icon: "👤",
      capacity: pricing.other.capacity,
      originalPrice:
        pricing.other.originalPrice ?? pricing.other.price,
      price: pricing.other.price,
      discountPercentage:
        pricing.other.discountPercentage ?? 0,
      guestsPerTicket: 1,
    });
  }

  // ====================================================
  // COUPLE TICKET
  // ====================================================

  if (
    isCoupleEvent &&
    pricing.couple.capacity !== null &&
    pricing.couple.capacity > 0 &&
    pricing.couple.price !== null
  ) {
    options.push({
      type: "COUPLE",
      title: "Couple",
      icon: "💑",
      capacity: pricing.couple.capacity,
      originalPrice:
        pricing.couple.originalPrice ?? pricing.couple.price,
      price: pricing.couple.price,
      discountPercentage:
        pricing.couple.discountPercentage ?? 0,
      guestsPerTicket: 2,
    });
  }

  return options;
};

// ======================================================
// CALCULATE CHECKOUT TICKET SUMMARY
// ======================================================

export const mapCheckoutPricingSummary = (
  options: CheckoutTicketOption[],
  quantities: CheckoutTicketQuantities,
): CheckoutPricingSummary => {

  const tickets = options
    .filter((option) => quantities[option.type] > 0)
    .map((option) => ({
      ...option,

      quantity: quantities[option.type],

      subtotal:
        Math.round(
          option.price * 100,
        ) * quantities[option.type] / 100,
    }));

  const totalTickets = tickets.reduce(
    (total, ticket) => total + ticket.quantity,
    0,
  );

  const totalGuests = tickets.reduce(
    (total, ticket) =>
      total +
      ticket.quantity * ticket.guestsPerTicket,
    0,
  );

  const originalTotalPaise = tickets.reduce(
    (total, ticket) =>
      total +
      Math.round(ticket.originalPrice * 100) *
        ticket.quantity,
    0,
  );

  const subtotalPaise = tickets.reduce(
    (total, ticket) =>
      total +
      Math.round(ticket.price * 100) *
        ticket.quantity,
    0,
  );

  return {
    tickets,

    totalTickets,

    totalGuests,

    originalTotal: originalTotalPaise / 100,

    discountAmount:
      (originalTotalPaise - subtotalPaise) / 100,

    subtotal: subtotalPaise / 100,
  };
};
