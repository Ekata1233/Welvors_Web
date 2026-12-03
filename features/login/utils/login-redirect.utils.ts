// ======================================================
// VALIDATE LOGIN REDIRECT URL
// ======================================================

export const getSafeRedirectUrl = (
  redirectUrl: string | null,
  fallbackUrl: string = "/",
): string => {

  if (!redirectUrl) {
    return fallbackUrl;
  }

  if (
    !redirectUrl.startsWith("/") ||
    redirectUrl.startsWith("//") ||
    redirectUrl.includes("\\")
  ) {
    return fallbackUrl;
  }

  try {

    const origin = window.location.origin;

    const url = new URL(
      redirectUrl,
      origin,
    );

    if (url.origin !== origin) {
      return fallbackUrl;
    }

    return (
      url.pathname +
      url.search +
      url.hash
    );

  } catch {
    return fallbackUrl;
  }
};