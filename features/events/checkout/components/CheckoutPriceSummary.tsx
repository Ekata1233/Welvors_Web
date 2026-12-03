
import {
  LoaderCircle,
  Ticket,
} from "lucide-react";

import type {
  CheckoutCalculateData,
  CheckoutTicketType,
} from "../types/event-checkout.types";

// ======================================================
// COMPONENT PROPS
// ======================================================

type CheckoutPriceSummaryProps = {
  calculation: CheckoutCalculateData | null;

  currency: string;

  isCalculating?: boolean;

  totalTickets: number;
};

// ======================================================
// TICKET LABELS
// ======================================================

const TICKET_LABELS: Record<
  CheckoutTicketType,
  string
> = {
  MEN: "Men ticket",
  WOMEN: "Women ticket",
  OTHER: "Other ticket",
  COUPLE: "Couple ticket",
};

// ======================================================
// FORMAT CURRENCY
// ======================================================

const formatCurrency = (
  value: string | number,
  currency: string = "INR",
): string => {

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return "—";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// ======================================================
// FORMAT PERCENTAGE
// ======================================================

const formatPercentage = (
  value: string | number,
): string => {

  const percentage = Number(value);

  if (!Number.isFinite(percentage)) {
    return "—";
  }

  return `${percentage}%`;
};

// ======================================================
// PRICE ROW COMPONENT
// ======================================================

type PriceRowProps = {
  label: string;
  amount: string;
  isDiscount?: boolean;
  isBold?: boolean;
  description?: string;
};

function PriceRow({
  label,
  amount,
  isDiscount = false,
  isBold = false,
  description,
}: PriceRowProps) {

  return (
    <div className="flex items-start justify-between gap-3">

      <div className="min-w-0 flex-1">

        <p
          className={`text-[13px] leading-[19px] ${
            isDiscount
              ? "font-semibold text-[#16834A]"
              : isBold
                ? "font-bold text-[#202020]"
                : "font-medium text-[#66615C]"
          }`}
        >
          {label}
        </p>

        {description && (
          <p className="mt-1 text-[11px] leading-[16px] text-[#908B85]">
            {description}
          </p>
        )}

      </div>

      <span
        className={`shrink-0 text-[14px] tabular-nums ${
          isDiscount
            ? "font-semibold text-[#16834A]"
            : "font-bold text-[#202020]"
        }`}
      >
        {amount}
      </span>

    </div>
  );
}

// ======================================================
// CHECKOUT PRICE SUMMARY
// ======================================================

export default function CheckoutPriceSummary({
  calculation,
  currency,
  isCalculating = false,
  totalTickets,
}: CheckoutPriceSummaryProps) {

  // ====================================================
  // LOADING STATE
  // ====================================================

  if (isCalculating) {
    return (
      <div className="rounded-[22px] bg-[#F6F6F4] p-5">

        <h3 className="text-[17px] font-bold text-[#202020]">
          Price breakdown
        </h3>

        <div
          role="status"
          className="flex min-h-[170px] flex-col items-center justify-center gap-3"
        >

          <LoaderCircle
            size={30}
            className="animate-spin text-[#EE4D78]"
          />

          <p className="text-[13px] font-semibold text-[#908B85]">
            Calculating your booking amount...
          </p>

        </div>

      </div>
    );
  }

  // ====================================================
  // EMPTY STATE
  // ====================================================

  if (!calculation) {
    return (
      <div className="rounded-[22px] bg-[#F6F6F4] p-5">

        <h3 className="text-[17px] font-bold text-[#202020]">
          Price breakdown
        </h3>

        <div className="flex min-h-[150px] flex-col items-center justify-center gap-3 text-center">

          <div className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#FDE4E9]">

            <Ticket
              size={24}
              className="text-[#EE4D78]"
            />

          </div>

          <p className="text-[13px] font-medium text-[#908B85]">

            {totalTickets > 0
              ? "Checkout amount is unavailable."
              : "Select tickets to view your price breakdown."}

          </p>

        </div>

      </div>
    );
  }

  // ====================================================
  // BACKEND CALCULATED VALUES
  // ====================================================

  const data = calculation;

  const activeCurrency =
    data.currency || currency || "INR";

  const money = (value: string | number) =>
    formatCurrency(value, activeCurrency);

  const hasTicketDiscount =
    Number(data.discountAmount) > 0;

  const hasCouponDiscount =
    Number(data.couponDiscount) > 0;

  const hasSavings =
    Number(data.totalSavings) > 0;

  // ====================================================
  // RENDER PRICE SUMMARY
  // ====================================================

  return (
    <div className="space-y-4 rounded-[22px] bg-[#F6F6F4] p-4 sm:p-5">

      {/* ================= HEADING ================= */}

      <h3 className="text-[17px] leading-[23px] font-bold text-[#202020]">

        Price breakdown

      </h3>

      {/* ================= TICKET BREAKDOWN ================= */}

      <div className="space-y-4">

        {data.ticketBreakdown.map((ticket) => {

          const hasDiscount =
            Number(ticket.discountAmount) > 0;

          return (
            <div
              key={ticket.ticketType}
              className="flex items-start justify-between gap-3"
            >

              <div className="min-w-0 flex-1">

                <p className="text-[14px] font-semibold text-[#66615C]">

                  {ticket.quantity} ×{" "}
                  {TICKET_LABELS[ticket.ticketType]}

                </p>

                {/* Original price and discount */}

                {hasDiscount && (

                  <div className="mt-1 flex flex-wrap items-center gap-2">

                    <span className="text-[12px] font-medium text-[#908B85] line-through">

                      {money(ticket.originalUnitPrice)}

                    </span>

                    <span className="rounded-[6px] bg-[#E3F3E9] px-2 py-1 text-[10px] leading-none font-bold text-[#16834A]">

                      {formatPercentage(
                        ticket.discountPercentage,
                      )}{" "}
                      OFF

                    </span>

                  </div>

                )}

                {/* Discounted unit price */}

                <p className="mt-1 text-[12px] text-[#908B85]">

                  {money(ticket.unitPrice)} per ticket

                </p>

              </div>

              {/* Total amount for ticket type */}

              <span className="shrink-0 text-[15px] font-bold tabular-nums text-[#202020]">

                {money(ticket.amount)}

              </span>

            </div>
          );
        })}

      </div>

      {/* ================= DIVIDER ================= */}

      <div className="border-t border-dashed border-[#DDD8D3]" />

      {/* ================= PRICE CALCULATION ================= */}

      <div className="space-y-3">

        {/* Original ticket amount */}

        <PriceRow
          label="Original ticket amount"
          amount={money(data.originalTicketAmount)}
        />

        {/* Ticket discount */}

        {hasTicketDiscount && (

          <PriceRow
            label="Ticket discount"
            amount={`−${money(data.discountAmount)}`}
            isDiscount
          />

        )}

        {/* Discounted ticket amount */}

        <PriceRow
          label="Ticket amount"
          amount={money(data.ticketAmount)}
          isBold
        />

        {/* Platform fee */}

        <PriceRow
          label="Platform fee"
          amount={money(data.platformFee)}
        />

        {/* Subtotal before GST */}

        <PriceRow
          label="Subtotal"
          amount={money(data.subtotal)}
        />

        {/* GST */}

        <PriceRow
          label={`GST (${formatPercentage(
            data.gstPercentage,
          )})`}
          amount={money(data.gstAmount)}
          description={`Applied on ${money(
            data.subtotal,
          )}`}
        />

        {/* Coupon discount */}

        {hasCouponDiscount && (

          <>

            <PriceRow
              label="Total before coupon"
              amount={money(data.totalBeforeCoupon)}
            />

            <PriceRow
              label={
                data.couponCode
                  ? `Coupon (${data.couponCode})`
                  : "Coupon discount"
              }
              amount={`−${money(data.couponDiscount)}`}
              isDiscount
            />

          </>

        )}

      </div>

      {/* ================= TOTAL SAVINGS ================= */}

      {hasSavings && (

        <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#E3F3E9] px-3 py-3">

          <span className="text-[13px] font-bold text-[#16834A]">

            🎉 Total savings

          </span>

          <span className="shrink-0 text-[15px] font-extrabold tabular-nums text-[#16834A]">

            {money(data.totalSavings)}

          </span>

        </div>

      )}

      {/* ================= DIVIDER ================= */}

      <div className="border-t border-dashed border-[#DDD8D3]" />

      {/* ================= FINAL PAYABLE AMOUNT ================= */}

      <div className="flex items-center justify-between gap-3">

        <div className="min-w-0 flex-1">

          <h4 className="text-[18px] leading-[24px] font-extrabold text-[#202020]">

            Total payable

          </h4>

          <p className="mt-1 text-[12px] font-medium text-[#908B85]">

            {data.ticketCount}{" "}
            {data.ticketCount === 1
              ? "ticket"
              : "tickets"}{" "}
            · {data.guestCount}{" "}
            {data.guestCount === 1
              ? "guest"
              : "guests"}

          </p>

          <p className="mt-1 text-[11px] text-[#908B85]">

            Inclusive of applicable GST

          </p>

        </div>

        <span className="shrink-0 text-[23px] font-extrabold tracking-tight tabular-nums text-[#202020] sm:text-[27px]">

          {money(data.totalAmount)}

        </span>

      </div>

    </div>
  );
}
