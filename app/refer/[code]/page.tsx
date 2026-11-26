
import { redirect, notFound } from "next/navigation";

export const instant = false;

interface ReferralPageProps {
  params: Promise<{
    code: string;
  }>;
}

export default async function ReferralPage({
  params,
}: ReferralPageProps) {
  const { code } = await params;

  // Validate referral code
  const referralCode = code?.trim();

  if (
    !referralCode ||
    !/^[A-Za-z0-9_-]{1,100}$/.test(referralCode)
  ) {
    notFound();
  }

  // Prepare referral parameter
  const referrer = new URLSearchParams({
    welvors_referral: referralCode,
  });

  // Generate Google Play Store URL
  const playStoreUrl = new URL(
    "https://play.google.com/store/apps/details"
  );

  playStoreUrl.searchParams.set(
    "id",
    "com.infynod.welvors"
  );

  playStoreUrl.searchParams.set(
    "referrer",
    referrer.toString()
  );

  // Direct redirect without showing any page
  redirect(playStoreUrl.toString());
}
