import type { User } from "@/types";

interface UserSelectorProps {
  users: User[];
  currentUserId: string;
  onChange: (userId: string) => void;
}

export default function UserSelector({ users, currentUserId, onChange }: UserSelectorProps) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-gray-500">משתמש נוכחי:</span>
      <select
        value={currentUserId}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 font-medium text-gray-900 shadow-sm focus:border-gray-400 focus:outline-none"
      >
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>
    </label>
  );
}
