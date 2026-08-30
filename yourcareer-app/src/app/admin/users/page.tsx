const MOCK_USERS = [
  { id: 'usr-1', name: 'Admin User', email: 'admin@yourcareer.in', role: 'admin', lastLogin: '2026-08-30 00:45' },
  { id: 'usr-2', name: 'Priya Sharma', email: 'priya@yourcareer.in', role: 'editor', lastLogin: '2026-08-29 18:20' },
  { id: 'usr-3', name: 'Rahul Das', email: 'rahul@yourcareer.in', role: 'writer', lastLogin: '2026-08-29 16:10' },
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Users &amp; Roles</h1>
          <p className="text-sm text-gray-400">Manage editorial team members and access roles</p>
        </div>
        <button className="bg-brand-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand-primary/90 transition-colors">
          + Invite User
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-xs font-semibold text-gray-400 uppercase border-b border-gray-100">
            <tr>
              <th className="px-5 py-3">User</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Last Login</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {MOCK_USERS.map((usr) => (
              <tr key={usr.id} className="hover:bg-gray-50/50">
                <td className="px-5 py-4">
                  <p className="font-semibold text-gray-900">{usr.name}</p>
                  <p className="text-xs text-gray-400">{usr.email}</p>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize ${
                      usr.role === 'admin'
                        ? 'bg-purple-100 text-purple-700'
                        : usr.role === 'editor'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {usr.role}
                  </span>
                </td>
                <td className="px-5 py-4 text-xs text-gray-400">{usr.lastLogin}</td>
                <td className="px-5 py-4 text-right">
                  <button className="text-xs text-brand-primary hover:underline font-semibold mr-3">
                    Edit Role
                  </button>
                  <button className="text-xs text-red-500 hover:underline">Revoke</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
