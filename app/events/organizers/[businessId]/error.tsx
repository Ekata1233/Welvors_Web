
"use client";

import Link from "next/link";

import {
  AlertCircle,
  RefreshCw,
} from "lucide-react";

type OrganizerErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function OrganizerError({
  reset,
}: OrganizerErrorProps) {

  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-white px-5 py-10">

      <div className="w-full max-w-[420px] rounded-[26px] border border-[#EAE6E2] bg-white p-7 text-center shadow-[0_5px_18px_rgba(0,0,0,0.05)]">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FDE4E9]">

          <AlertCircle
            size={30}
            className="text-[#D63260]"
          />

        </div>

        <h2 className="mt-5 text-[22px] font-extrabold text-[#202020]">

          Unable to load organiser

        </h2>

        <p className="mt-2 text-[14px] leading-[22px] text-[#908B85]">

          Something went wrong while loading the organiser profile.
          Please try again.

        </p>

        <button
          type="button"
          onClick={reset}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#EE527E] to-[#C5345D] px-5 py-3 text-[14px] font-bold text-white"
        >

          <RefreshCw size={17} />

          Try again

        </button>

        <Link
          href="/events"
          className="mt-4 inline-block text-[14px] font-bold text-[#D63260]"
        >

          Back to events

        </Link>

      </div>

    </main>
  );
}
