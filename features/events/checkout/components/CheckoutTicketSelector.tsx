
"use client";

import { Minus, Plus, Ticket } from "lucide-react";

import type {
  CheckoutTicketOption,
  CheckoutTicketQuantities,
  CheckoutTicketType,
} from "../types/event-checkout.types";

import {
  formatEventCurrency,
} from "../../details/utils/event-details.utils";

type CheckoutTicketSelectorProps = {
  options: CheckoutTicketOption[];

  quantities: CheckoutTicketQuantities;

  maxTickets: number;

  totalTickets: number;

  currency: string;

  onQuantityChange: (
    type: CheckoutTicketType,
    change: number,
  ) => void;
};

export default function CheckoutTicketSelector({
  options,
  quantities,
  maxTickets,
  totalTickets,
  currency,
  onQuantityChange,
}: CheckoutTicketSelectorProps) {

  return (
    <section className="w-full space-y-3">

      {/* ================= SECTION HEADING ================= */}

      <div className="flex flex-wrap items-center justify-between gap-2">

        <div>
          <h2 className="text-[19px] font-bold text-[#202020]">
            Select tickets
          </h2>

          <p className="mt-1 text-[12px] text-[#908B85]">
            Choose tickets for yourself and your guests.
          </p>
        </div>

        <span className="rounded-full bg-[#FDE4E9] px-3 py-1.5 text-[12px] font-bold text-[#D7446B]">
          {totalTickets}/{maxTickets} selected
        </span>

      </div>

      {/* ================= TICKET OPTIONS ================= */}

      {options.map((option) => {

        const quantity = quantities[option.type];

        const isSelected = quantity > 0;

        const canIncrease =
          totalTickets < maxTickets &&
          quantity < option.capacity;

        const hasDiscount =
          option.originalPrice > option.price;

        return (
          <article
            key={option.type}
            className={`flex min-h-[94px] items-center gap-3 rounded-[19px] border p-3 transition-all duration-200 sm:gap-4 sm:p-4 ${
              isSelected
                ? "border-[#EE4D78] bg-[#FFF3F6]"
                : "border-[#EAE6E2] bg-white"
            }`}
          >

            {/* TICKET ICON */}

            <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[15px] bg-[#FDE4E9] text-[24px] sm:h-[56px] sm:w-[56px]">

              {option.icon}

            </div>

            {/* TICKET INFORMATION */}

            <div className="min-w-0 flex-1">

              <h3 className="text-[15px] font-bold text-[#202020] sm:text-[16px]">
                {option.title} ticket
              </h3>

              <div className="mt-1 flex flex-wrap items-center gap-2">

                <span className="text-[16px] font-extrabold text-[#202020]">
                  {formatEventCurrency(
                    option.price,
                    currency,
                  )}
                </span>

                {hasDiscount && (
                  <>
                    <span className="text-[12px] font-medium text-[#908B85] line-through">
                      {formatEventCurrency(
                        option.originalPrice,
                        currency,
                      )}
                    </span>

                    {option.discountPercentage > 0 && (
                      <span className="rounded-md bg-[#E5F4EB] px-1.5 py-0.5 text-[10px] font-bold text-[#16834A]">
                        {option.discountPercentage}% OFF
                      </span>
                    )}
                  </>
                )}

              </div>

              <p className="mt-1 text-[11px] text-[#908B85]">

                {option.type === "COUPLE"
                  ? "Includes entry for 2 guests"
                  : "Includes entry for 1 guest"}

              </p>

            </div>

            {/* ================= QUANTITY CONTROLS ================= */}

            <div className="flex shrink-0 items-center gap-2">

              <button
                type="button"
                aria-label={`Remove ${option.title} ticket`}
                disabled={quantity === 0}
                onClick={() =>
                  onQuantityChange(option.type, -1)
                }
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[10px] border border-[#EAC4CF] bg-white text-[#D7446B] transition-colors hover:bg-[#FDE4E9] disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
              >
                <Minus size={17} />
              </button>

              <span className="min-w-[20px] text-center text-[15px] font-bold text-[#202020]">
                {quantity}
              </span>

              <button
                type="button"
                aria-label={`Add ${option.title} ticket`}
                disabled={!canIncrease}
                onClick={() =>
                  onQuantityChange(option.type, 1)
                }
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[10px] bg-[#EE4D78] text-white transition-colors hover:bg-[#C8325B] disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
              >
                <Plus size={17} />
              </button>

            </div>

          </article>
        );
      })}

      {/* ================= TICKET LIMIT INFORMATION ================= */}

      <div className="flex items-center gap-2 rounded-[12px] bg-[#F8F5F2] px-3 py-2.5">

        <Ticket
          size={16}
          className="shrink-0 text-[#D7446B]"
        />

        <p className="text-[12px] font-medium text-[#908B85]">
          Maximum {maxTickets}{" "}
          {maxTickets === 1 ? "ticket" : "tickets"} per user.
        </p>

      </div>

      {options.length === 0 && (
        <p className="rounded-xl bg-[#F8F5F2] p-4 text-sm text-[#908B85]">
          No ticket options are currently configured for this event.
        </p>
      )}

    </section>
  );
}
