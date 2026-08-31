import type { UserRole } from "@/types";

interface RoleToggleProps {
  role: UserRole;
  onChange: (role: UserRole) => void;
}

export default function RoleToggle({ role, onChange }: RoleToggleProps) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 bg-gray-100 p-1 text-sm font-medium">
      <button
        type="button"
        onClick={() => onChange("employee")}
        className={`rounded-md px-3 py-1.5 transition-colors ${
          role === "employee" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
        }`}
      >
        עובד
      </button>
      <button
        type="button"
        onClick={() => onChange("manager")}
        className={`rounded-md px-3 py-1.5 transition-colors ${
          role === "manager" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
        }`}
      >
        מנהל
      </button>
    </div>
  );
}
