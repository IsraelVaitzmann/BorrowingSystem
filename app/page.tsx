"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import EquipmentFilters from "@/components/EquipmentFilters";
import EquipmentList from "@/components/EquipmentList";
import ManagerStats from "@/components/ManagerStats";
import LoansTable from "@/components/LoansTable";
import FeedbackMessage from "@/components/FeedbackMessage";
import { initialItems, initialLoans, users } from "@/data/mockData";
import { borrowItem, filterItems, returnItemAsEmployee, returnItemAsManager } from "@/lib/equipment";
import type { EquipmentFilter, Feedback, Item, Loan, UserRole } from "@/types";

export default function Home() {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [loans, setLoans] = useState<Loan[]>(initialLoans);
  const [role, setRole] = useState<UserRole>("employee");
  const [currentUserId, setCurrentUserId] = useState(users[0].id);
  const [filter, setFilter] = useState<EquipmentFilter>("all");
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const usersById = useMemo(
    () => Object.fromEntries(users.map((u) => [u.id, u.name])),
    []
  );

  const isManager = role === "manager";

  const visibleItems = useMemo(
    () => filterItems(items, loans, filter, search, currentUserId),
    [items, loans, filter, search, currentUserId]
  );

  const activeLoanRows = useMemo(
    () =>
      loans
        .filter((loan) => loan.status === "active")
        .map((loan) => {
          const item = items.find((i) => i.id === loan.itemId);
          if (!item) return null;
          return { loan, item, borrowerName: usersById[loan.userId] ?? "לא ידוע" };
        })
        .filter((row): row is { loan: Loan; item: Item; borrowerName: string } => row !== null)
        .sort((a, b) => (a.loan.borrowedAt < b.loan.borrowedAt ? 1 : -1)),
    [loans, items, usersById]
  );

  const stats = useMemo(
    () => ({
      total: items.length,
      available: items.filter((i) => i.status === "available").length,
      borrowed: items.filter((i) => i.status === "borrowed").length,
    }),
    [items]
  );

  function handleBorrow(itemId: string) {
    const result = borrowItem({ items, loans }, itemId, currentUserId);
    if (result.ok) {
      setItems(result.state.items);
      setLoans(result.state.loans);
    }
    setFeedback({ type: result.ok ? "success" : "error", message: result.message });
  }

  function handleReturn(itemId: string) {
    const result = isManager
      ? returnItemAsManager({ items, loans }, itemId)
      : returnItemAsEmployee({ items, loans }, itemId, currentUserId);
    if (result.ok) {
      setItems(result.state.items);
      setLoans(result.state.loans);
    }
    setFeedback({ type: result.ok ? "success" : "error", message: result.message });
  }

  return (
    <div className="min-h-full bg-gray-50">
      <FeedbackMessage feedback={feedback} onDismiss={() => setFeedback(null)} />

      <Header
        role={role}
        onRoleChange={setRole}
        users={users}
        currentUserId={currentUserId}
        onUserChange={setCurrentUserId}
      />

      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
        {isManager && (
          <section className="flex flex-col gap-4">
            <ManagerStats total={stats.total} available={stats.available} borrowed={stats.borrowed} />
            <div>
              <h2 className="mb-3 text-lg font-semibold text-gray-900">ציוד מושאל</h2>
              <LoansTable rows={activeLoanRows} onReturn={handleReturn} />
            </div>
          </section>
        )}

        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-gray-900">{isManager ? "כל הציוד" : "ציוד"}</h2>
          <EquipmentFilters search={search} onSearchChange={setSearch} filter={filter} onFilterChange={setFilter} />
          <EquipmentList
            items={visibleItems}
            loans={loans}
            usersById={usersById}
            currentUserId={currentUserId}
            isManager={isManager}
            onBorrow={handleBorrow}
            onReturn={handleReturn}
          />
        </section>
      </main>
    </div>
  );
}
