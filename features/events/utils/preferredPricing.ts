type Category = "women" | "men" | "other" | "couple";
type Field = "Capacity" | "EntryPrice" | "DiscountedPrice" | "DiscountPercentage";
type Amount = number | string | null;

export type EventPricing = Partial<Record<`${Category}${Field}`, Amount>> & {
  priceType?: string | null;
  startingPrice?: Amount;
};

function amount(value: Amount | undefined) {
  if (typeof value === "string" && /^\d+(\.\d+)?$/.test(value.trim())) {
    value = Number(value);
  }
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : null;
}

export function getPreferredPricing(event: EventPricing, gender?: string | null) {
  const order: Category[] = event.priceType === "PER_COUPLE"
    ? ["couple"]
    : gender === "MEN"
      ? ["men", "women", "other"]
      : gender === "OTHER"
        ? ["other", "women", "men"]
        : ["women", "men", "other"];

  for (const category of order) {
    // Configured capacity stays positive even when all seats have sold.
    const capacity = amount(event[`${category}Capacity`]);
    const originalPrice = amount(event[`${category}EntryPrice`]);
    if (!capacity || originalPrice === null) continue;

    const discounted = amount(event[`${category}DiscountedPrice`]);
    const percentage = amount(event[`${category}DiscountPercentage`]);
    const discountedPrice = discounted !== null && discounted < originalPrice &&
      (discounted > 0 || percentage === 100)
      ? discounted
      : null;

    return {
      category,
      isFallback: category !== order[0],
      price: discountedPrice ?? originalPrice,
      originalPrice,
      discountedPrice,
      discountPercentage: discountedPrice !== null && percentage && percentage <= 100
        ? percentage
        : 0,
    };
  }

  const startingPrice = amount(event.startingPrice);
  return {
    category: null,
    isFallback: true,
    price: startingPrice && event.priceType !== "PER_COUPLE" ? startingPrice : null,
    originalPrice: null,
    discountedPrice: null,
    discountPercentage: 0,
  };
}
