import type { User, UserRole } from "@/types";
import RoleToggle from "./RoleToggle";
import UserSelector from "./UserSelector";

interface HeaderProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  users: User[];
  currentUserId: string;
  onUserChange: (userId: string) => void;
}

export default function Header({ role, onRoleChange, users, currentUserId, onUserChange }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <h1 className="text-xl font-bold text-gray-900">ניהול ציוד משרדי</h1>
        <div className="flex flex-wrap items-center gap-3">
          <UserSelector users={users} currentUserId={currentUserId} onChange={onUserChange} />
          <RoleToggle role={role} onChange={onRoleChange} />
        </div>
      </div>
    </header>
  );
}
