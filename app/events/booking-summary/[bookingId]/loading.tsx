export default function BookingSummaryLoading() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1440px] animate-pulse px-4 py-8 sm:px-6 lg:px-8">

      <div className="mb-6 h-8 w-[220px] rounded-lg bg-[#EAE6E2]" />

      <div className="mb-6 flex h-[250px] flex-col items-center justify-center rounded-[26px] border border-[#EEE8E4] bg-white">

        <div className="h-20 w-20 rounded-full bg-[#EAE6E2]" />

        <div className="mt-5 h-7 w-[220px] rounded-lg bg-[#EAE6E2]" />

        <div className="mt-3 h-4 w-[180px] rounded-lg bg-[#EAE6E2]" />

      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">

        <div className="space-y-6">

          <div className="h-[420px] rounded-[26px] bg-[#EAE6E2]" />

          <div className="h-[220px] rounded-[26px] bg-[#EAE6E2]" />

        </div>

        <div className="h-[520px] rounded-[26px] bg-[#EAE6E2]" />

      </div>

    </main>
  );
}