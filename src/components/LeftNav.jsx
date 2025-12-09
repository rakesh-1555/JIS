import React, { useState } from "react";

export default function LeftNav({ isOpen, onClose }) {
  const items = [
    "Overview",
    "Projects",
    "eCommerce",
    "Account",
    "Blog",
    "Social",
  ];
  const [active, setActive] = useState("Overview");

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-900 
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        p-4 flex flex-col gap-6 border-r border-gray-100 dark:border-gray-800
      `}
      >
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs">
              BW
            </div>
            <div className="text-sm font-semibold">ByeWind</div>
          </div>
          <button onClick={onClose} className="lg:hidden text-gray-500">
            ✕
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {items.map((it) => (
            <div
              key={it}
              onClick={() => {
                setActive(it);
                if (window.innerWidth < 1024) onClose();
              }}
              className={`px-2 py-1.5 rounded-lg text-sm cursor-pointer transition-colors ${
                active === it
                  ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50"
              }`}
            >
              {it}
            </div>
          ))}
        </nav>
        <div className="px-2 text-xs text-gray-400">Favorites</div>
        <div className="px-2 text-xs text-gray-400">Dashboards</div>
      </aside>
    </>
  );
}
