import { Category } from '@/types';

interface CategoryBadgeProps {
  category: Category;
  small?: boolean;
}

export default function CategoryBadge({ category, small = false }: CategoryBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold text-white ${category.color} ${
        small ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1'
      }`}
    >
      <span>{category.icon}</span>
      <span>{category.name}</span>
    </span>
  );
}
