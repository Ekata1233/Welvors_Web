
"use client";

import { useState } from "react";

import {
  ImageIcon,
  UserRound,
} from "lucide-react";

type OrganizerImageProps = {
  src: string | null | undefined;
  alt: string;
  className?: string;
  fallback?: "image" | "user" | "logo";
  eager?: boolean;
};

export default function OrganizerImage({
  src,
  alt,
  className = "",
  fallback = "image",
  eager = false,
}: OrganizerImageProps) {

  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const hasImage =
    Boolean(src) && failedImage !== src;

  if (hasImage && src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        onError={() => setFailedImage(src)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-[#F4F1ED] text-[#A39C95] ${className}`}
    >

      {fallback === "logo" ? (
        <span className="text-[42px]">
          🌴
        </span>
      ) : fallback === "user" ? (
        <UserRound
          size={32}
          strokeWidth={1.5}
        />
      ) : (
        <ImageIcon
          size={30}
          strokeWidth={1.5}
        />
      )}

    </div>
  );
}
