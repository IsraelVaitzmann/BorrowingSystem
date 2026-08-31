import type { EquipmentFilter, Item, Loan } from "@/types";

export interface EquipmentState {
  items: Item[];
  loans: Loan[];
}

export type EquipmentResult =
  | { ok: true; state: EquipmentState; message: string }
  | { ok: false; message: string };

export function formatBorrowedDate(isoDate: string): string {
  const date = new Date(isoDate);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const time = date.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });
  return `${day}.${month}.${year}, ${time}`;
}

export function getActiveLoanForItem(loans: Loan[], itemId: string): Loan | undefined {
  return loans.find((loan) => loan.itemId === itemId && loan.status === "active");
}

export function getActiveLoansForUser(loans: Loan[], userId: string): Loan[] {
  return loans.filter((loan) => loan.userId === userId && loan.status === "active");
}

export function borrowItem(state: EquipmentState, itemId: string, userId: string): EquipmentResult {
  const item = state.items.find((i) => i.id === itemId);
  if (!item) {
    return { ok: false, message: "הפריט לא נמצא." };
  }
  if (item.status === "borrowed" || getActiveLoanForItem(state.loans, itemId)) {
    return { ok: false, message: "לא ניתן להשאיל את הפריט — הוא כבר מושאל." };
  }

  const newLoan: Loan = {
    id: `l${Date.now()}`,
    itemId,
    userId,
    borrowedAt: new Date().toISOString(),
    returnedAt: null,
    status: "active",
  };

  return {
    ok: true,
    message: "הפריט הושאל בהצלחה",
    state: {
      items: state.items.map((i) => (i.id === itemId ? { ...i, status: "borrowed" } : i)),
      loans: [...state.loans, newLoan],
    },
  };
}

function returnItem(state: EquipmentState, itemId: string, userId: string | null): EquipmentResult {
  const item = state.items.find((i) => i.id === itemId);
  if (!item) {
    return { ok: false, message: "הפריט לא נמצא." };
  }
  const activeLoan = getActiveLoanForItem(state.loans, itemId);
  if (!activeLoan) {
    if (item.status === "available") {
      return { ok: false, message: "הפריט כבר מסומן כזמין." };
    }
    return { ok: false, message: "לא נמצאה השאלה פעילה עבור פריט זה." };
  }
  if (userId !== null && activeLoan.userId !== userId) {
    return { ok: false, message: "אין לך הרשאה להחזיר פריט זה." };
  }

  const returnedAt = new Date().toISOString();
  return {
    ok: true,
    message: "הפריט הוחזר בהצלחה",
    state: {
      items: state.items.map((i) => (i.id === itemId ? { ...i, status: "available" } : i)),
      loans: state.loans.map((loan) =>
        loan.id === activeLoan.id ? { ...loan, returnedAt, status: "returned" } : loan
      ),
    },
  };
}

export function returnItemAsEmployee(state: EquipmentState, itemId: string, userId: string): EquipmentResult {
  return returnItem(state, itemId, userId);
}

export function returnItemAsManager(state: EquipmentState, itemId: string): EquipmentResult {
  return returnItem(state, itemId, null);
}

export function filterItems(
  items: Item[],
  loans: Loan[],
  filter: EquipmentFilter,
  search: string,
  currentUserId: string
): Item[] {
  const query = search.trim().toLowerCase();

  return items.filter((item) => {
    if (query) {
      const matchesName = item.name.toLowerCase().includes(query);
      const matchesCategory = item.category.toLowerCase().includes(query);
      if (!matchesName && !matchesCategory) return false;
    }

    if (filter === "available") return item.status === "available";
    if (filter === "borrowed") return item.status === "borrowed";
    if (filter === "mine") {
      const activeLoan = getActiveLoanForItem(loans, item.id);
      return activeLoan?.userId === currentUserId;
    }
    return true;
  });
}
