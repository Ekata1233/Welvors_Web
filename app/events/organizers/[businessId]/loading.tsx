
export default function Loading() {

  return (
    <main
      aria-label="Loading organizer profile"
      className="min-h-screen w-full animate-pulse bg-white pb-10"
    >

      {/* ================= COVER SKELETON ================= */}

      <div className="h-[190px] w-full bg-[#EAE6E2] sm:h-[280px] lg:h-[340px] xl:h-[380px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">

        {/* ================= LOGO ================= */}

        <div className="-mt-[46px] h-[94px] w-[94px] rounded-[28px] border-4 border-white bg-[#EAE6E2] sm:-mt-[60px] sm:h-[120px] sm:w-[120px]" />

        {/* ================= PROFILE ================= */}

        <div className="mt-6 h-8 w-[75%] max-w-[500px] rounded-lg bg-[#EAE6E2]" />

        <div className="mt-3 h-4 w-full max-w-[700px] rounded bg-[#F1EEEA]" />

        <div className="mt-2 h-4 w-[65%] rounded bg-[#F1EEEA]" />

        {/* ================= TAGS ================= */}

        <div className="mt-4 flex gap-2">

          {Array.from(
            { length: 3 },
            (_, index) => (
              <div
                key={index}
                className="h-8 w-[100px] rounded-full bg-[#F1EEEA]"
              />
            ),
          )}

        </div>

        {/* ================= BUTTONS ================= */}

        <div className="mt-5 grid grid-cols-2 gap-3 lg:max-w-[400px]">

          <div className="h-12 rounded-[17px] bg-[#F5CBD6]" />

          <div className="h-12 rounded-[17px] bg-[#F1EEEA]" />

        </div>

        {/* ================= STATISTICS ================= */}

        <div className="mt-6 grid grid-cols-4 divide-x divide-[#EAE6E2] overflow-hidden rounded-[22px] border border-[#EAE6E2]">

          {Array.from(
            { length: 4 },
            (_, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-3 p-4"
              >

                <div className="h-6 w-10 rounded bg-[#EAE6E2]" />

                <div className="h-3 w-12 rounded bg-[#F1EEEA]" />

              </div>
            ),
          )}

        </div>

        {/* ================= UPCOMING TRIPS ================= */}

        <div className="mt-8 h-7 w-40 rounded bg-[#EAE6E2]" />

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {Array.from(
            { length: 3 },
            (_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[26px] border border-[#EAE6E2]"
              >

                <div className="h-[200px] bg-[#EAE6E2]" />

                <div className="space-y-3 p-4">

                  <div className="h-5 w-[80%] rounded bg-[#EAE6E2]" />

                  <div className="h-4 w-[60%] rounded bg-[#F1EEEA]" />

                  <div className="h-8 w-full rounded-full bg-[#F1EEEA]" />

                </div>

              </div>
            ),
          )}

        </div>

      </div>

    </main>
  );
}
