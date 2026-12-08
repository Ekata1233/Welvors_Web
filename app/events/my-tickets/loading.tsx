export default function MyTicketsLoading() {
  return (
    <main className="min-h-screen w-full bg-[#F5F3EF]">

      <div className="mx-auto max-w-[1280px] animate-pulse px-4 py-8">

        <div className="mx-auto mb-6 h-8 w-[160px] rounded-lg bg-[#E5DFD8]" />

        <div className="mb-4 flex gap-5 rounded-xl bg-white p-4">

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-5 w-[80px] rounded bg-[#EEEAE5]"
            />
          ))}

        </div>

        <div className="mb-4 flex gap-2">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-9 w-[100px] rounded-full bg-[#E5DFD8]"
            />
          ))}

        </div>

        <div className="space-y-4">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-[24px] bg-white p-4"
            >

              <div className="flex gap-4">

                <div className="h-[90px] w-[90px] rounded-2xl bg-[#EEEAE5]" />

                <div className="flex-1 space-y-3">

                  <div className="h-3 w-[140px] rounded bg-[#EEEAE5]" />

                  <div className="h-5 w-[60%] rounded bg-[#EEEAE5]" />

                  <div className="h-3 w-[40%] rounded bg-[#EEEAE5]" />

                </div>

              </div>

              <div className="mt-4 h-11 rounded-full bg-[#EEEAE5]" />

            </div>
          ))}

        </div>

      </div>

    </main>
  );
}