
import CategoryEventsView from "@/features/events/category-events/components/CategoryEventsView";

interface CategoryPageProps {
  params: Promise<{
    categoryId: string;
  }>;
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { categoryId } = await params;

  return (
    <CategoryEventsView
      key={categoryId}
      categoryId={categoryId}
    />
  );
}
