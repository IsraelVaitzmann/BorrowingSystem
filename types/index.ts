export type UserRole = "employee" | "manager";

export interface User {
  id: string;
  name: string;
}

export type ItemStatus = "available" | "borrowed";

export interface Item {
  id: string;
  name: string;
  category: string;
  status: ItemStatus;
  icon: string;
}

export type LoanStatus = "active" | "returned";

export interface Loan {
  id: string;
  itemId: string;
  userId: string;
  borrowedAt: string;
  returnedAt: string | null;
  status: LoanStatus;
}

export type EquipmentFilter = "all" | "available" | "borrowed" | "mine";

export interface Feedback {
  type: "success" | "error";
  message: string;
}
