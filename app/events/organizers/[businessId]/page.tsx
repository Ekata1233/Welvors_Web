
import OrganizerProfileView from "@/features/events/organizer/components/OrganizerProfileView";

import {
  getOrganizerProfile,
} from "@/features/events/organizer/services/organizer-profile.service";

type OrganizerPageProps = {
  params: Promise<{
    businessId: string;
  }>;
};

export default async function OrganizerPage({
  params,
}: OrganizerPageProps) {

  // ====================================================
  // STEP 1 - GET BUSINESS ID FROM URL
  // ====================================================

  const { businessId } = await params;

  // ====================================================
  // STEP 2 - FETCH ORGANIZER PROFILE
  // ====================================================

  const data = await getOrganizerProfile(
    businessId,
  );

  // ====================================================
  // STEP 3 - RENDER ORGANIZER DETAILS PAGE
  // ====================================================

  return (
    <OrganizerProfileView data={data} />
  );
}
