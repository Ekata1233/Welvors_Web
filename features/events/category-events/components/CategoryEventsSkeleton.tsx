
interface CategoryEventsSkeletonProps {
  showHero?: boolean;
  count?: number;
}

export default function CategoryEventsSkeleton({
  showHero = true,
  count = 6,
}: CategoryEventsSkeletonProps) {
  return (
    <div className="w-full animate-pulse">

      {/* Hero Skeleton */}
      {showHero && (
        <div className="relative h-[220px] w-full bg-[#DCD8D4] sm:h-[240px] lg:h-[260px]">

          <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 py-6 sm:px-6 lg:px-8">

            <div className="h-[44px] w-[44px] rounded-full bg-white/70" />

            <div className="space-y-3">

              <div className="h-8 w-8 rounded-lg bg-white/60" />

              <div className="h-7 w-[190px] rounded-lg bg-white/60" />

              <div className="h-4 w-[280px] max-w-full rounded bg-white/50" />

            </div>

          </div>

        </div>
      )}

      <div
        className={
          showHero
            ? "mx-auto w-full max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8"
            : "w-full"
        }
      >

        {/* Filter Skeleton */}
        {showHero && (
          <div className="mb-6 flex gap-3 overflow-hidden">

            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-[39px] w-[110px] shrink-0 rounded-full bg-[#EEEAE6]"
              />
            ))}

          </div>
        )}

        {/* Card Skeleton */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {Array.from({ length: count }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[26px] border border-[#EFEAE6] bg-white"
            >

              <div className="relative h-[210px] bg-[#EAE6E2] xl:h-[230px]">

                <div className="absolute top-3 right-3 h-[43px] w-[43px] rounded-full bg-white/70" />

                <div className="absolute bottom-3 left-3 h-7 w-[140px] rounded-full bg-white/70" />

              </div>

              <div className="space-y-3 p-4">

                <div className="h-5 w-[75%] rounded bg-[#EAE6E2]" />

                <div className="h-3 w-[85%] rounded bg-[#F0ECE8]" />

                <div className="h-3 w-[65%] rounded bg-[#F0ECE8]" />

                <div className="h-3 w-[70%] rounded bg-[#F0ECE8]" />

                <div className="flex items-center justify-between border-t border-dashed border-[#EAE6E2] pt-4">

                  <div className="h-6 w-[120px] rounded bg-[#EAE6E2]" />

                  <div className="h-10 w-[90px] rounded-full bg-[#F3DCE4]" />

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}
