
import OrganizerImage from "../components/OrganizerImage";

import OrganizerHorizontalScroll from "../components/OrganizerHorizontalScroll";

import type {
  OrganizerTeamMember,
} from "../types/organizer-profile.types";

type OrganizerTeamProps = {
  team: OrganizerTeamMember[] | null;
};

export default function OrganizerTeam({
  team,
}: OrganizerTeamProps) {
  const members = (team ?? []).filter(
    (member) =>
      member.id && member.fullName,
  );

  if (members.length === 0) {
    return null;
  }

  return (
    <OrganizerHorizontalScroll
      title="Meet the team"
      className="gap-2 pb-2 sm:gap-3"
    >

      {members.map((member) => (
        <div
          key={member.id}
          className="
            group
            flex
            w-[calc((100%-24px)/4)]
            min-w-0
            shrink-0
            snap-start
            flex-col
            items-center
            text-center
            sm:w-[calc((100%-36px)/4)]
            lg:w-[calc((100%-24px)/3)]
          "
        >

          {/* ================= TEAM MEMBER PHOTO ================= */}

          <div className="aspect-square w-full max-w-[82px] overflow-hidden rounded-full border-2 border-[#F5C3D2] bg-white p-[3px] transition-all duration-300 group-hover:border-[#EE527E] sm:max-w-[100px] sm:p-1">

            <div className="h-full w-full overflow-hidden rounded-full">

              <OrganizerImage
                src={member.photoUrl}
                alt={member.fullName}
                fallback="user"
              />

            </div>

          </div>

          {/* ================= TEAM MEMBER NAME ================= */}

          <h3 className="mt-2 w-full text-[12px] leading-[17px] font-bold break-words text-[#202020] sm:text-[14px] sm:leading-[20px]">

            {member.fullName}

          </h3>

          {/* ================= DESIGNATION ================= */}

          {member.designation && (
            <p className="mt-0.5 text-[11px] leading-[16px] text-[#908B85] sm:text-[12px]">

              {member.designation}

            </p>
          )}

        </div>
      ))}

    </OrganizerHorizontalScroll>
  );
}
