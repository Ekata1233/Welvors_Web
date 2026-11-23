
import { redirect, notFound } from "next/navigation";

export const instant = false;

interface EventPageProps {
  params: Promise<{
    eventId: string;
  }>;
}

export default async function EventPage({
  params,
}: EventPageProps) {
  const { eventId } = await params;

  // Step 1: Validate Event ID
  const id = eventId?.trim();

  if (
    !id ||
    !/^[A-Za-z0-9_-]{1,150}$/.test(id)
  ) {
    notFound();
  }

  // Step 2: Prepare event parameter
  const referrer = new URLSearchParams({
    welvors_event: id,
  });

  // Step 3: Generate Google Play Store URL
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

  // Step 4: Direct redirect to Play Store
  redirect(playStoreUrl.toString());
}
