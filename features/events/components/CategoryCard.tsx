import Image from "next/image";
import type { EventCategory } from "../types/event.types";

type CategoryCardProps = {
  category: EventCategory;
  isSelected?: boolean;
  onClick: (categoryId: string) => void;
};

export default function CategoryCard({
  category,
  isSelected = false,
  onClick,
}: CategoryCardProps) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onClick(category.id)}
      className={`group relative block h-[160px] w-full min-w-0 cursor-pointer overflow-hidden rounded-[24px] bg-white text-left shadow-[0_12px_30px_rgba(0,0,0,0.08),0_2px_5px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 ${
        isSelected ? "ring-2 ring-[#EE4D78]" : ""
      }`}
    >
    {/* Category Image - 80px */}
<div className="relative h-[80px] w-full overflow-hidden">
  {category.image ? (
    <Image
      src={category.image}
      alt={category.name}
      fill
      sizes="(max-width: 640px) 60vw, (max-width: 1280px) 40vw, 180px"
      loading="lazy"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-gray-100">
      <span className="text-3xl">
        {category.icon || "📅"}
      </span>
    </div>
  )}
</div>

      {/* Category Icon */}
      <div className="absolute top-[60px] left-[12px] z-10 flex h-[36px] w-[36px] items-center justify-center rounded-[12px] bg-white text-[20px] shadow-[0_5px_12px_rgba(0,0,0,0.12)]">
        {category.icon}
      </div>

      {/* Category Content - 80px */}
      <div className="h-[80px] min-w-0 px-3 pt-[20px] pb-[5px]">

        {/* Title */}
        <h3
          title={category.name}
          className="truncate text-[15px] leading-[19px] font-bold text-[#202020]"
        >
          {category.name}
        </h3>

        {/* Description */}
        <p className="mt-1 line-clamp-2 text-[12px] leading-[16px] font-normal text-[#908B85]">
          {category.description}
        </p>

      </div>
    </button>
  );
}