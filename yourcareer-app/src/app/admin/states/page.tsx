import { STATES } from '@/lib/constants';

export default function AdminStatesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">States &amp; UTs</h1>
          <p className="text-sm text-gray-400">Manage 28 States + 8 UTs + All India tagging</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {STATES.map((st) => (
            <div
              key={st.id}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-gray-50/50 hover:border-blue-200 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 bg-blue-100 text-brand-primary font-mono text-xs font-bold rounded flex items-center justify-center">
                  {st.abbreviation}
                </span>
                <div>
                  <p className="text-xs font-bold text-gray-800">{st.name}</p>
                  <p className="text-[10px] text-gray-400 font-mono">/state/{st.slug}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
