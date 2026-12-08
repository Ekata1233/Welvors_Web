
import CategoryEventsSkeleton from "@/features/events/category-events/components/CategoryEventsSkeleton";

export default function CategoryPageLoading() {
  return (
    <main className="min-h-[75vh] w-full bg-white">
      <CategoryEventsSkeleton />
    </main>
  );
}
