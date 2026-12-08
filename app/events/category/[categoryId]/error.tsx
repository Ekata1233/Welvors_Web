
"use client";

import Link from "next/link";

import {
  AlertCircle,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

interface CategoryPageErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function CategoryPageError({
  error,
  reset,
}: CategoryPageErrorProps) {
  return (
    <main className="flex min-h-[65vh] w-full items-center justify-center bg-white px-4">

      <div className="w-full max-w-[450px] rounded-[26px] border border-[#EAE6E2] bg-white p-8 text-center shadow-sm">

        <div className="mx-auto mb-5 flex h-[65px] w-[65px] items-center justify-center rounded-full bg-red-50">

          <AlertCircle
            size={32}
            className="text-[#D43D69]"
          />

        </div>

        <h2 className="text-[22px] font-bold text-[#202020]">
          Something went wrong
        </h2>

        <p className="mt-3 text-[14px] leading-relaxed text-[#908B85]">
          {error.message ||
            "Unable to load this category. Please try again."}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">

          <Link
            href="/events"
            className="flex items-center gap-2 rounded-full bg-[#F3F0EC] px-5 py-3 text-[13px] font-bold text-[#202020]"
          >
            <ArrowLeft size={16} />
            Events
          </Link>

          <button
            type="button"
            onClick={reset}
            className="flex cursor-pointer items-center gap-2 rounded-full bg-[#D43D69] px-5 py-3 text-[13px] font-bold text-white"
          >
            <RefreshCw size={16} />
            Try again
          </button>

        </div>

      </div>

    </main>
  );
}
