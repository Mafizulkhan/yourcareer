import { CATEGORIES } from '@/lib/constants';

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Categories</h1>
          <p className="text-sm text-gray-400">Manage site categories and taxonomy</p>
        </div>
        <button className="bg-brand-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand-primary/90 transition-colors">
          + Add Category
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-xs font-semibold text-gray-400 uppercase border-b border-gray-100">
            <tr>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Slug</th>
              <th className="px-5 py-3">Description</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {CATEGORIES.map((cat) => (
              <tr key={cat.id} className="hover:bg-gray-50/50">
                <td className="px-5 py-4 font-semibold text-gray-900 flex items-center gap-2">
                  <span>{cat.icon}</span>
                  {cat.name}
                </td>
                <td className="px-5 py-4 font-mono text-xs text-gray-400">{cat.slug}</td>
                <td className="px-5 py-4 text-xs text-gray-500">{cat.description}</td>
                <td className="px-5 py-4 text-right">
                  <button className="text-xs text-brand-primary hover:underline font-semibold mr-3">
                    Edit
                  </button>
                  <button className="text-xs text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
