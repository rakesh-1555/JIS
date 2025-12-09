import React from "react";

export default function StatCard({ title, value, sub }) {
  return (
    <div
      className="card flex flex-col gap-2 cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => alert(`Clicked on ${title}: ${value}`)}
    >
      <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
      <div className="text-2xl font-semibold">{value}</div>
      {sub && <div className="text-xs text-gray-400">{sub}</div>}
    </div>
  );
}
