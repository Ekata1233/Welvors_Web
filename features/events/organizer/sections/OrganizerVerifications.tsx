
import type {
  OrganizerVerification,
} from "../types/organizer-profile.types";

type OrganizerVerificationsProps = {
  verifications: OrganizerVerification[] | null;
};

export default function OrganizerVerifications({
  verifications,
}: OrganizerVerificationsProps) {

  const verifiedItems = (
    verifications ?? []
  ).filter(
    (item) =>
      item.isVerified === true &&
      Boolean(item.title),
  );

  if (verifiedItems.length === 0) {
    return null;
  }

  return (
    <section className="w-full min-w-0">

      <h2 className="mb-4 text-[21px] leading-[28px] font-extrabold text-[#202020] sm:text-[24px]">

        Verified by Welvors

      </h2>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 xl:grid-cols-2">

        {verifiedItems.map((item) => (
          <div
            key={item.type}
            className="flex min-w-0 items-center gap-2.5 rounded-[17px] bg-[#E5F6EE] p-3 sm:gap-3 sm:rounded-[20px] sm:p-4"
          >

            {item.icon && (
              <span className="shrink-0 text-[23px] sm:text-[27px]">

                {item.icon}

              </span>
            )}

            <div className="min-w-0">

              <h3 className="text-[12px] leading-[18px] font-bold text-[#168044] sm:text-[15px] sm:leading-[21px]">

                {item.title}

              </h3>

              {item.description && (
                <p className="mt-0.5 text-[11px] leading-[17px] break-words text-[#3C825E] sm:text-[13px]">

                  {item.description}

                </p>
              )}

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
