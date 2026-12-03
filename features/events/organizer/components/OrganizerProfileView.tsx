
import OrganizerHero from "../sections/OrganizerHero";
import OrganizerStatistics from "../sections/OrganizerStatistics";
import OrganizerVerifications from "../sections/OrganizerVerifications";
import OrganizerUpcomingTrips from "../sections/OrganizerUpcomingTrips";
import OrganizerTeam from "../sections/OrganizerTeam";
import OrganizerGallery from "../sections/OrganizerGallery";
import OrganizerReviews from "../sections/OrganizerReviews";
import OrganizerContact from "../sections/OrganizerContact";

import type {
  OrganizerProfileData,
} from "../types/organizer-profile.types";

type OrganizerProfileViewProps = {
  data: OrganizerProfileData;
};

export default function OrganizerProfileView({
  data,
}: OrganizerProfileViewProps) {
  const {
    profile,
    actions,
    statistics,
    verifications,
    upcomingTrips,
    team,
    pastTripPhotos,
    reviews,
    contact,
  } = data;

  const hasVerifications = (
    verifications ?? []
  ).some(
    (item) =>
      item.isVerified &&
      Boolean(item.title),
  );

  const hasUpcomingTrips = (
    upcomingTrips ?? []
  ).some(
    (trip) =>
      trip.eventId &&
      trip.eventDateId &&
      trip.title,
  );

  const hasTeam = (team ?? []).some(
    (member) => member.id && member.fullName,
  );

  const hasGallery = (
    pastTripPhotos ?? []
  ).some(
    (photo) => photo.id && photo.imageUrl,
  );

  const hasReviews =
    (reviews ?? []).length > 0;

  const hasContact = Boolean(
    profile.website ||
    profile.instagramUrl ||
    contact?.phoneNumber ||
    contact?.email ||
    contact?.cancellationPolicy,
  );

  const hasSidebar =
    hasVerifications ||
    hasTeam ||
    hasContact;

  return (
    <main className="min-h-screen w-full min-w-0 bg-white pb-10 lg:pb-16">

      {/* ================= ORGANIZER HERO ================= */}

      <OrganizerHero
        profile={profile}
        actions={actions}
      />

      {/* ================= PAGE CONTENT ================= */}

      <div className="mx-auto w-full min-w-0 max-w-[1440px] px-5 pt-5 sm:px-8 sm:pt-6 lg:px-10 lg:pt-8 xl:px-12">

        {/* ================= STATISTICS ================= */}

        <OrganizerStatistics
          statistics={statistics}
        />

        <div className="mt-7 space-y-8 sm:mt-9 sm:space-y-10">

          {/* ================= MOBILE VERIFICATIONS ================= */}

          {hasVerifications && (
            <div className="min-w-0 lg:hidden">

              <OrganizerVerifications
                verifications={verifications}
              />

            </div>
          )}

          {/* ================= TOP CONTENT GRID ================= */}

          {(hasUpcomingTrips || hasSidebar) && (
            <div
              className={`grid min-w-0 grid-cols-1 items-start gap-8 xl:gap-10 ${
                hasUpcomingTrips && hasSidebar
                  ? "lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]"
                  : ""
              }`}
            >

              {/* ================= UPCOMING TRIPS ================= */}

              {hasUpcomingTrips && (
                <div className="w-full min-w-0">

                  <OrganizerUpcomingTrips
                    trips={upcomingTrips}
                  />

                </div>
              )}

              {/* ================= DESKTOP SIDEBAR ================= */}

              {hasSidebar && (
                <aside className="hidden w-full min-w-0 lg:block">

                  <div className="space-y-8 rounded-[26px] border border-[#EAE6E2] bg-white p-5 shadow-[0_5px_18px_rgba(0,0,0,0.04)] xl:p-6">

                    {hasVerifications && (
                      <OrganizerVerifications
                        verifications={verifications}
                      />
                    )}

                    {hasTeam && (
                      <OrganizerTeam
                        team={team}
                      />
                    )}

                    {hasContact && (
                      <OrganizerContact
                        profile={profile}
                        contact={contact}
                      />
                    )}

                  </div>

                </aside>
              )}

            </div>
          )}

          {/* ================= MOBILE TEAM ================= */}

          {hasTeam && (
            <div className="w-full min-w-0 lg:hidden">

              <OrganizerTeam team={team} />

            </div>
          )}

          {/* ================= FULL WIDTH GALLERY ================= */}

          {hasGallery && (
            <div className="w-full min-w-0">

              <OrganizerGallery
                photos={pastTripPhotos}
              />

            </div>
          )}

          {/* ================= FULL WIDTH REVIEWS ================= */}

          {hasReviews && (
            <div className="w-full min-w-0">

              <OrganizerReviews
                reviews={reviews}
                statistics={statistics}
              />

            </div>
          )}

          {/* ================= MOBILE CONTACT ================= */}

          {hasContact && (
            <div className="w-full min-w-0 lg:hidden">

              <OrganizerContact
                profile={profile}
                contact={contact}
              />

            </div>
          )}

        </div>

      </div>

    </main>
  );
}
