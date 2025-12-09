import React, { useState } from "react";
import ThemeToggle from "./components/ThemeToggle";
import LeftNav from "./components/LeftNav";
import RightPanel from "./components/RightPanel";
import DashboardMain from "./components/DashboardMain";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <LeftNav isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col h-screen relative">
        <header className="flex items-center justify-between px-4 lg:px-8 py-4 border-b border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1 -ml-2 text-gray-600 dark:text-gray-300"
            >
              <span className="text-xl">☰</span>
            </button>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span className="hidden sm:inline">Dashboards</span>
              <span className="hidden sm:inline">/</span>
              <span className="text-gray-900 dark:text-gray-100">Default</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search"
                className="pl-8 pr-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm focus:outline-none w-32 lg:w-48 transition-all focus:w-64"
              />
              <span className="absolute left-2.5 top-2 text-gray-400 text-xs">
                🔍
              </span>
            </div>
            <ThemeToggle />
            <button
              onClick={() => setRightPanelOpen(true)}
              className="xl:hidden p-1 text-gray-600 dark:text-gray-300"
            >
              <span className="text-xl">🔔</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 cursor-pointer hover:ring-2 ring-indigo-500 transition-all"></div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden relative">
          <DashboardMain />
          <RightPanel
            isOpen={rightPanelOpen}
            onClose={() => setRightPanelOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}
