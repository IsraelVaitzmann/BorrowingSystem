interface ManagerStatsProps {
  total: number;
  available: number;
  borrowed: number;
}

export default function ManagerStats({ total, available, borrowed }: ManagerStatsProps) {
  const stats = [
    { label: "סה״כ פריטים", value: total },
    { label: "זמינים", value: available, className: "text-green-700" },
    { label: "מושאלים", value: borrowed, className: "text-red-700" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className={`text-3xl font-bold text-gray-900 ${stat.className ?? ""}`}>{stat.value}</p>
          <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
