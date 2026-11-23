
export const APP_CONFIG = {
  packageName: "com.infynod.welvors",

  // Replace with actual Apple App Store URL.
  appStoreUrl: process.env.NEXT_PUBLIC_APP_STORE_URL || "",

  websiteUrl: "https://www.welvors.com",
};

export type RedirectType = "referral" | "event";

export function getPlayStoreUrl(
  type: RedirectType,
  value: string
): string {
  const referrer = new URLSearchParams();

  if (type === "referral") {
    referrer.set("welvors_referral", value);
  } else {
    referrer.set("welvors_event", value);
  }

  const playStore = new URL(
    "https://play.google.com/store/apps/details"
  );

  playStore.searchParams.set(
    "id",
    APP_CONFIG.packageName
  );

  playStore.searchParams.set(
    "referrer",
    referrer.toString()
  );

  return playStore.toString();
}

export function getAppStoreUrl(): string {
  return APP_CONFIG.appStoreUrl;
}

export function getDeviceType():
  "android" | "ios" | "desktop" {
  if (typeof navigator === "undefined") {
    return "desktop";
  }

  const ua = navigator.userAgent;

  if (/android/i.test(ua)) {
    return "android";
  }

  if (
    /iPad|iPhone|iPod/i.test(ua) ||
    (
      navigator.platform === "MacIntel" &&
      navigator.maxTouchPoints > 1
    )
  ) {
    return "ios";
  }

  return "desktop";
}
