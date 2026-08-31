import type { Item, Loan } from "@/types";
import { getActiveLoanForItem } from "@/lib/equipment";
import EquipmentCard from "./EquipmentCard";

interface EquipmentListProps {
  items: Item[];
  loans: Loan[];
  usersById: Record<string, string>;
  currentUserId: string;
  isManager: boolean;
  onBorrow: (itemId: string) => void;
  onReturn: (itemId: string) => void;
}

export default function EquipmentList({ items, loans, usersById, currentUserId, isManager, onBorrow, onReturn }: EquipmentListProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center text-gray-500">
        אין פריטים להצגה
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const activeLoan = getActiveLoanForItem(loans, item.id);
        const canReturn = !!activeLoan && (isManager || activeLoan.userId === currentUserId);

        return (
          <EquipmentCard
            key={item.id}
            item={item}
            borrowerName={activeLoan ? usersById[activeLoan.userId] : undefined}
            borrowedAt={activeLoan?.borrowedAt}
            canReturn={canReturn}
            onBorrow={onBorrow}
            onReturn={onReturn}
          />
        );
      })}
    </div>
  );
}
