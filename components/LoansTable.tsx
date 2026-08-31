import type { Item, Loan } from "@/types";
import { formatBorrowedDate } from "@/lib/equipment";

interface LoanRow {
  loan: Loan;
  item: Item;
  borrowerName: string;
}

interface LoansTableProps {
  rows: LoanRow[];
  onReturn: (itemId: string) => void;
}

export default function LoansTable({ rows, onReturn }: LoansTableProps) {
  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white py-12 text-center text-gray-500">
        אין כרגע ציוד מושאל
      </div>
    );
  }

  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm sm:block">
        <table className="w-full text-right text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 text-gray-500">
            <tr>
              <th className="px-4 py-3 font-medium">פריט</th>
              <th className="px-4 py-3 font-medium">קטגוריה</th>
              <th className="px-4 py-3 font-medium">סטטוס</th>
              <th className="px-4 py-3 font-medium">אצל מי</th>
              <th className="px-4 py-3 font-medium">מאז</th>
              <th className="px-4 py-3 font-medium">פעולה</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map(({ loan, item, borrowerName }) => (
              <tr key={loan.id}>
                <td className="px-4 py-3 font-medium text-gray-900">
                  {item.icon} {item.name}
                </td>
                <td className="px-4 py-3 text-gray-600">{item.category}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">🔴 מושאל</span>
                </td>
                <td className="px-4 py-3 text-gray-900">{borrowerName}</td>
                <td className="px-4 py-3 text-gray-500">{formatBorrowedDate(loan.borrowedAt)}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onReturn(item.id)}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                  >
                    החזר
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 sm:hidden">
        {rows.map(({ loan, item, borrowerName }) => (
          <div key={loan.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-900">
                {item.icon} {item.name}
              </span>
              <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">🔴 מושאל</span>
            </div>
            <p className="mt-1 text-sm text-gray-500">{item.category}</p>
            <p className="mt-2 text-sm text-gray-600">
              אצל: <span className="font-medium text-gray-900">{borrowerName}</span>
            </p>
            <p className="text-sm text-gray-500">מאז {formatBorrowedDate(loan.borrowedAt)}</p>
            <button
              type="button"
              onClick={() => onReturn(item.id)}
              className="mt-3 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              החזר
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
