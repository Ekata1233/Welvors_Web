
"use client";

import type {
  EventDetailsApi,
} from "../../details/types/event-details.types";

import {
  formatEnumLabel,
} from "../../details/utils/event-details.utils";

type CheckoutPoliciesProps = {
  event: EventDetailsApi;

  accepted: boolean;

  onChange: (accepted: boolean) => void;
};

export default function CheckoutPolicies({
  event,
  accepted,
  onChange,
}: CheckoutPoliciesProps) {

  return (
    <section className="space-y-3 rounded-[20px] border border-[#EAE6E2] bg-[#FAF8F5] p-4">

      <h2 className="text-[17px] font-bold text-[#202020]">
        Cancellation &amp; refund
      </h2>

      {event.cancellationPolicy && (
        <span className="inline-flex rounded-full bg-[#FFF1DC] px-3 py-1 text-[12px] font-semibold text-[#9A620D]">
          {formatEnumLabel(event.cancellationPolicy)}
          {" "}policy
        </span>
      )}

      {event.cancellationDescription && (
        <p className="text-[13px] leading-[20px] text-[#65605B]">
          {event.cancellationDescription}
        </p>
      )}

      {event.refundPolicy && (
        <div>
          <h3 className="text-[13px] font-bold text-[#202020]">
            Refund policy
          </h3>

          <p className="mt-1 text-[13px] leading-[20px] text-[#65605B]">
            {event.refundPolicy}
          </p>
        </div>
      )}

      {event.reschedulingPolicy && (
        <div>
          <h3 className="text-[13px] font-bold text-[#202020]">
            Rescheduling policy
          </h3>

          <p className="mt-1 text-[13px] leading-[20px] text-[#65605B]">
            {event.reschedulingPolicy}
          </p>
        </div>
      )}

      {event.rules?.length > 0 && (
        <details className="rounded-xl border border-[#EAE6E2] bg-white p-3">

          <summary className="cursor-pointer text-[13px] font-bold text-[#202020]">
            View event rules
          </summary>

          <ul className="mt-3 list-disc space-y-2 pl-5 text-[12px] leading-[18px] text-[#65605B]">

            {event.rules.map((rule, index) => (
              <li key={index}>
                {rule}
              </li>
            ))}

          </ul>

        </details>
      )}

      <div className="border-t border-[#EAE6E2]" />

      <label className="flex cursor-pointer items-start gap-3">

        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) =>
            onChange(e.target.checked)
          }
          className="mt-0.5 h-5 w-5 shrink-0 accent-[#EE4D78]"
        />

        <span className="text-[13px] leading-[20px] font-semibold text-[#202020]">
          I agree to the{" "}
          <span className="text-[#EE4D78] underline">
            cancellation &amp; refund policy
          </span>
          {" "}and event rules.
        </span>

      </label>

    </section>
  );
}
