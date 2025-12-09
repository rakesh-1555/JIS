import React from "react";

export default function RightPanel({ isOpen, onClose }) {
  const notes = [
    { msg: "You fixed a bug.", time: "Just now" },
    { msg: "New user registered.", time: "59 minutes ago" },
    { msg: "You fixed a bug.", time: "12 hours ago" },
    { msg: "Andi Lane subscribed to you.", time: "Today, 11:59 AM" },
  ];

  return (
    <>
      {/* Mobile Overlay for Right Panel */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 xl:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
        fixed xl:static inset-y-0 right-0 z-30 w-72 bg-white dark:bg-gray-900
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? "translate-x-0" : "translate-x-full xl:translate-x-0"}
        p-4 flex flex-col gap-6 border-l border-gray-100 dark:border-gray-800 overflow-y-auto
      `}
      >
        <div className="flex items-center justify-between xl:hidden">
          <div className="text-sm font-semibold">Notifications</div>
          <button onClick={onClose} className="text-gray-500">
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="text-sm font-semibold hidden xl:block">
            Notifications
          </div>
          <div className="space-y-4">
            {notes.map((n, i) => (
              <div
                key={i}
                className="flex gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 p-2 rounded-lg -mx-2 transition-colors"
              >
                <div className="mt-1 w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xs">
                  ⚡
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-900 dark:text-gray-200">
                    {n.msg}
                  </div>
                  <div className="text-xs text-gray-400">{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-sm font-semibold">Activities</div>
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center text-xs">
              🎨
            </div>
            <div>
              <div className="text-sm">Changed the style.</div>
              <div className="text-xs text-gray-400">Just now</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-sm font-semibold">Contacts</div>
          <div className="space-y-3">
            {[
              "Natali Craig",
              "Drew Cano",
              "Andi Lane",
              "Koray Okumus",
              "Kate Morrison",
              "Melody Macy",
            ].map((name) => (
              <div key={name} className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
