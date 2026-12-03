
import type {
  OrganizerProfile,
  OrganizerContactData,
} from "../types/organizer-profile.types";

import {
  getSafeExternalUrl,
} from "../utils/organizer-profile.utils";

type OrganizerContactProps = {
  profile: OrganizerProfile;
  contact?: OrganizerContactData | null;
};

type ContactItem = {
  id: string;
  icon: string;
  title: string;
  description?: string | null;
  href?: string | null;
  external?: boolean;
};

export default function OrganizerContact({
  profile,
  contact,
}: OrganizerContactProps) {

  const website = getSafeExternalUrl(
    profile.website,
  );

  const instagram = getSafeExternalUrl(
    profile.instagramUrl,
  );

  const items: ContactItem[] = [];

  // ====================================================
  // PHONE NUMBER
  // ====================================================

  if (contact?.phoneNumber) {
    items.push({
      id: "phone",
      icon: "📞",
      title: contact.phoneNumber,
      description: contact.workingHours,
      href: `tel:${contact.phoneNumber.replace(
        /[^\d+]/g,
        "",
      )}`,
    });
  }

  // ====================================================
  // EMAIL
  // ====================================================

  if (contact?.email) {
    items.push({
      id: "email",
      icon: "✉️",
      title: contact.email,
      description: contact.emailResponseTime,
      href: `mailto:${contact.email}`,
    });
  }

  // ====================================================
  // WEBSITE
  // ====================================================

  if (website && website !== instagram) {
    items.push({
      id: "website",
      icon: "🌐",
      title: "Website",
      description: new URL(website).hostname,
      href: website,
      external: true,
    });
  }

  // ====================================================
  // INSTAGRAM
  // ====================================================

  if (instagram) {
    items.push({
      id: "instagram",
      icon: "📸",
      title: "Instagram",
      description: "View Instagram profile or post",
      href: instagram,
      external: true,
    });
  }

  // ====================================================
  // CANCELLATION POLICY
  // ====================================================

  if (contact?.cancellationPolicy) {
    items.push({
      id: "policy",
      icon: "📄",
      title: "Cancellation policy",
      description:
        contact.cancellationPolicy,
    });
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="w-full min-w-0">

      <h2 className="mb-3 text-[21px] leading-[28px] font-extrabold text-[#202020] sm:text-[24px]">

        Contact &amp; policies

      </h2>

      <div className="divide-y divide-[#EAE6E2]">

        {items.map((item) => {

          const content = (
            <>

              {/* ================= CONTACT ICON ================= */}

              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[13px] bg-[#F3F0EA] text-[20px] sm:h-[46px] sm:w-[46px]">

                {item.icon}

              </div>

              {/* ================= CONTACT DETAILS ================= */}

              <div className="min-w-0 flex-1">

                <h3 className="text-[15px] leading-[22px] font-bold break-words text-[#202020] sm:text-[16px]">

                  {item.title}

                </h3>

                {item.description && (
                  <p className="mt-0.5 text-[13px] leading-[20px] break-words text-[#65615D]">

                    {item.description}

                  </p>
                )}

              </div>

            </>
          );

          if (item.href) {
            return (
              <a
                key={item.id}
                href={item.href}
                target={
                  item.external
                    ? "_blank"
                    : undefined
                }
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex items-center gap-3 py-4 transition-colors hover:bg-[#FFF9FA]"
              >

                {content}

              </a>
            );
          }

          return (
            <div
              key={item.id}
              className="flex items-center gap-3 py-4"
            >

              {content}

            </div>
          );
        })}

      </div>

    </section>
  );
}
