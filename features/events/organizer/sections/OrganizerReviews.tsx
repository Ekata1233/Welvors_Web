
import OrganizerImage from "../components/OrganizerImage";

import type {
  OrganizerReview,
  OrganizerStatisticsData,
} from "../types/organizer-profile.types";

type OrganizerReviewsProps = {
  reviews: OrganizerReview[] | null;
  statistics: OrganizerStatisticsData | null;
};

export default function OrganizerReviews({
  reviews,
  statistics,
}: OrganizerReviewsProps) {

  const reviewItems = reviews ?? [];

  if (reviewItems.length === 0) {
    return null;
  }

  const averageRating =
    statistics?.averageRating;

  return (
    <section className="w-full min-w-0">

      {/* ================= SECTION HEADING ================= */}

      <h2 className="mb-4 text-[21px] leading-[28px] font-extrabold text-[#202020] sm:text-[24px]">

        Reviews

        {averageRating != null && (
          <> · {averageRating.toFixed(1)}★</>
        )}

      </h2>

      {/* ================= REVIEW CARDS ================= */}

      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">

        {reviewItems.map((review) => {

          const reviewerName =
            review.isAnonymous
              ? "Anonymous guest"
              : review.user?.name?.trim() ||
                "Guest";

          const profilePhoto =
            review.isAnonymous
              ? null
              : review.user?.photoUrl;

          const rating = Number.isFinite(
            review.rating,
          )
            ? Math.min(
                5,
                Math.max(0, review.rating),
              )
            : 0;

          return (
            <article
              key={review.id}
              className="flex min-w-0 flex-col rounded-[22px] border border-[#EAE6E2] bg-white p-4 transition-all duration-300 hover:border-[#F5CBD6] hover:bg-[#FFF9FA] sm:rounded-[24px] sm:p-5"
            >

              {/* ================= REVIEWER ================= */}

              <div className="flex items-center gap-3">

                <div className="h-[42px] w-[42px] shrink-0 overflow-hidden rounded-full bg-[#F4F1ED] sm:h-[46px] sm:w-[46px]">

                  <OrganizerImage
                    src={profilePhoto}
                    alt={reviewerName}
                    fallback="user"
                  />

                </div>

                <div className="min-w-0">

                  <h3 className="text-[16px] leading-[22px] font-bold text-[#202020]">

                    {reviewerName}

                  </h3>

                  <div
                    aria-label={`${rating} out of 5 stars`}
                    className="mt-1 flex items-center text-[15px] leading-[18px]"
                  >

                    {Array.from(
                      { length: 5 },
                      (_, index) => (
                        <span
                          key={index}
                          aria-hidden="true"
                          className={
                            index < Math.round(rating)
                              ? "text-[#FFAA18]"
                              : "text-[#E5DFDA]"
                          }
                        >

                          ★

                        </span>
                      ),
                    )}

                  </div>

                </div>

              </div>

              {/* ================= REVIEW COMMENT ================= */}

              {review.comment && (
                <p className="mt-3 text-[14px] leading-[23px] whitespace-pre-line text-[#65615D] sm:text-[15px] sm:leading-[25px]">

                  &quot;{review.comment}&quot;

                </p>
              )}

              {/* ================= ORGANIZER REPLY ================= */}

              {review.reply && (
                <div className="mt-4 rounded-[14px] bg-[#F8F7F5] p-3">

                  <p className="text-[12px] font-bold text-[#202020]">

                    Response from organiser

                  </p>

                  <p className="mt-1 text-[13px] leading-[21px] whitespace-pre-line text-[#65615D]">

                    {review.reply}

                  </p>

                </div>
              )}

            </article>
          );
        })}

      </div>

    </section>
  );
}
