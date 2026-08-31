import type { Item } from "@/types";
import { formatBorrowedDate } from "@/lib/equipment";

interface EquipmentCardProps {
  item: Item;
  borrowerName?: string;
  borrowedAt?: string;
  canReturn: boolean;
  onBorrow: (itemId: string) => void;
  onReturn: (itemId: string) => void;
}

export default function EquipmentCard({ item, borrowerName, borrowedAt, canReturn, onBorrow, onReturn }: EquipmentCardProps) {
  const isAvailable = item.status === "available";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden>
            {item.icon}
          </span>
          <div>
            <h3 className="font-semibold text-gray-900">{item.name}</h3>
            <p className="text-sm text-gray-500">{item.category}</p>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
            isAvailable ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}
        >
          {isAvailable ? "🟢 זמין" : "🔴 מושאל"}
        </span>
      </div>

      {!isAvailable && borrowerName && borrowedAt && (
        <div className="rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-600">
          <p>
            אצל: <span className="font-medium text-gray-900">{borrowerName}</span>
          </p>
          <p className="text-gray-500">מאז {formatBorrowedDate(borrowedAt)}</p>
        </div>
      )}

      <div className="mt-auto pt-1">
        {isAvailable ? (
          <button
            type="button"
            onClick={() => onBorrow(item.id)}
            className="w-full rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700"
          >
            השאל פריט
          </button>
        ) : canReturn ? (
          <button
            type="button"
            onClick={() => onReturn(item.id)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            החזר פריט
          </button>
        ) : null}
      </div>
    </div>
  );
}
