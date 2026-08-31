import type { Item, Loan, User } from "@/types";

export const users: User[] = [
  { id: "u1", name: "דנה כהן" },
  { id: "u2", name: "יוסי לוי" },
  { id: "u3", name: "רון ישראלי" },
  { id: "u4", name: "מאיה אברהם" },
  { id: "u5", name: "נועה לוי" },
];

export const initialItems: Item[] = [
  { id: "i1", name: 'MacBook Pro 14"', category: "מחשבים ניידים", status: "borrowed", icon: "💻" },
  { id: "i2", name: "Dell Latitude 5440", category: "מחשבים ניידים", status: "available", icon: "💻" },
  { id: "i3", name: "Lenovo ThinkPad", category: "מחשבים ניידים", status: "available", icon: "💻" },
  { id: "i4", name: 'Dell 27"', category: "מסכים", status: "borrowed", icon: "🖥️" },
  { id: "i5", name: 'Samsung 24"', category: "מסכים", status: "available", icon: "🖥️" },
  { id: "i6", name: "LG UltraFine", category: "מסכים", status: "available", icon: "🖥️" },
  { id: "i7", name: "Epson Projector", category: "מקרנים", status: "borrowed", icon: "🎥" },
  { id: "i8", name: "BenQ Projector", category: "מקרנים", status: "available", icon: "🎥" },
  { id: "i9", name: "Rode Wireless GO", category: "ציוד הקלטה", status: "available", icon: "🎙️" },
  { id: "i10", name: "Zoom H6", category: "ציוד הקלטה", status: "borrowed", icon: "🎙️" },
  { id: "i11", name: "Blue Yeti", category: "ציוד הקלטה", status: "available", icon: "🎙️" },
  { id: "i12", name: "iPad Pro 11\"", category: "מחשבים ניידים", status: "available", icon: "📱" },
];

export const initialLoans: Loan[] = [
  { id: "l1", itemId: "i1", userId: "u1", borrowedAt: "2026-08-28T09:15:00.000Z", returnedAt: null, status: "active" },
  { id: "l2", itemId: "i4", userId: "u2", borrowedAt: "2026-08-25T13:40:00.000Z", returnedAt: null, status: "active" },
  { id: "l3", itemId: "i7", userId: "u3", borrowedAt: "2026-08-30T08:00:00.000Z", returnedAt: null, status: "active" },
  { id: "l4", itemId: "i10", userId: "u1", borrowedAt: "2026-08-29T16:20:00.000Z", returnedAt: null, status: "active" },
];
