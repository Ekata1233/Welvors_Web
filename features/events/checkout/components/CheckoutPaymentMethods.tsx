
"use client";

import type {
  CheckoutPaymentMethod,
} from "../types/event-checkout.types";

const PAYMENT_METHODS: {
  id: CheckoutPaymentMethod;
  icon: string;
  title: string;
}[] = [
  {
    id: "UPI",
    icon: "📱",
    title: "UPI · GPay, PhonePe",
  },
  {
    id: "WALLET",
    icon: "👛",
    title: "Welvors Wallet",
  },
  {
    id: "CARD",
    icon: "💳",
    title: "Credit / Debit card",
  },
];

type CheckoutPaymentMethodsProps = {
  selectedMethod: CheckoutPaymentMethod;

  onChange: (method: CheckoutPaymentMethod) => void;
};

export default function CheckoutPaymentMethods({
  selectedMethod,
  onChange,
}: CheckoutPaymentMethodsProps) {

  return (
    <fieldset className="space-y-3">

      <legend className="mb-3 text-[18px] font-bold text-[#202020]">
        Payment method
      </legend>

      {PAYMENT_METHODS.map((method) => {

        const isSelected =
          selectedMethod === method.id;

        return (
          <label
            key={method.id}
            className={`flex min-h-[60px] cursor-pointer items-center gap-3 rounded-[18px] border px-4 py-3 transition-all duration-200 ${
              isSelected
                ? "border-[#EE4D78] bg-[#FDE4E9]"
                : "border-[#EAE6E2] bg-white hover:bg-[#FAF8F6]"
            }`}
          >

            <input
              type="radio"
              name="paymentMethod"
              value={method.id}
              checked={isSelected}
              onChange={() => onChange(method.id)}
              className="h-[18px] w-[18px] shrink-0 accent-[#EE4D78]"
            />

            <span className="text-[19px]">
              {method.icon}
            </span>

            <span className="text-[15px] font-bold text-[#202020]">
              {method.title}
            </span>

          </label>
        );
      })}

    </fieldset>
  );
}
