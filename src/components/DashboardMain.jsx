import React from "react";
import StatCard from "./StatCard";

export default function DashboardMain() {
  return (
    <main className="flex-1 p-4 lg:p-8 space-y-8 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Overview</h1>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-500">Today</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Views" value="7,265" sub="+11.01%" />
        <StatCard title="Visits" value="3,671" sub="-0.03%" />
        <StatCard title="New Users" value="156" sub="+15.03%" />
        <StatCard title="Active Users" value="2,318" sub="+6.08%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1 lg:col-span-2 card min-h-[300px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <div className="flex gap-4 overflow-x-auto pb-2 sm:pb-0">
              <div className="text-sm font-medium border-b-2 border-black dark:border-white pb-1 whitespace-nowrap cursor-pointer">
                Total Users
              </div>
              <div className="text-sm text-gray-400 whitespace-nowrap cursor-pointer hover:text-gray-600 dark:hover:text-gray-300">
                Total Projects
              </div>
              <div className="text-sm text-gray-400 whitespace-nowrap cursor-pointer hover:text-gray-600 dark:hover:text-gray-300">
                Operating Status
              </div>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-black dark:bg-white"></span>{" "}
                This year
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-300"></span>{" "}
                Last year
              </span>
            </div>
          </div>
          <div className="flex-1 relative h-64 w-full mt-4">
            {/* Y-Axis Labels */}
            <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[10px] text-gray-400 pr-2 font-medium">
              <span>30K</span>
              <span>20K</span>
              <span>10K</span>
              <span>0</span>
            </div>

            {/* Chart Area */}
            <div className="absolute left-8 right-0 top-2 bottom-6">
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 100 50"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor="currentColor"
                      stopOpacity="0.1"
                      className="text-black dark:text-white"
                    />
                    <stop
                      offset="100%"
                      stopColor="currentColor"
                      stopOpacity="0"
                      className="text-black dark:text-white"
                    />
                  </linearGradient>
                </defs>

                {/* Last Year Line (Dashed Blue) */}
                <path
                  d="M0,42 C10,35 10,29 16,29 S25,33 32,31 S40,25 48,17 S55,39 64,39 S75,35 80,28 S90,15 95,10 L100,5"
                  fill="none"
                  stroke="#a5b4fc"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  className="opacity-60"
                />

                {/* This Year Area Fill */}
                <path
                  d="M0,30 C10,25 10,28 16,28 S25,38 32,38 S40,28 48,25 S55,10 64,10 S75,4 80,4 S90,14 95,14 L100,12 V50 H0 Z"
                  fill="url(#fillGradient)"
                  stroke="none"
                />

                {/* This Year Line (Solid) */}
                <path
                  d="M0,30 C10,25 10,28 16,28 S25,38 32,38 S40,28 48,25 S55,10 64,10 S75,4 80,4 S90,14 95,14 L100,12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  className="text-black dark:text-white"
                />
              </svg>
            </div>

            {/* X-Axis Labels */}
            <div className="absolute bottom-0 left-8 right-0 flex justify-between text-[10px] text-gray-400">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="text-sm font-medium mb-4">Traffic by Website</div>
          <ul className="space-y-4">
            {[
              "Google",
              "YouTube",
              "Instagram",
              "Pinterest",
              "Facebook",
              "Twitter",
            ].map((site) => (
              <div
                key={site}
                className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 p-1 rounded transition-colors"
              >
                <div className="text-sm flex-1">{site}</div>
                <div className="w-16 h-1 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-black dark:bg-white"
                    style={{ width: `${Math.floor(Math.random() * 60) + 20}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="text-sm font-medium mb-4">Traffic by Device</div>
          <div className="flex items-end justify-center gap-4 h-48">
            {[
              { name: "Linux", h: "40%", c: "bg-indigo-300" },
              { name: "Mac", h: "70%", c: "bg-teal-300" },
              { name: "iOS", h: "50%", c: "bg-black dark:bg-white" },
              { name: "Windows", h: "80%", c: "bg-blue-300" },
              { name: "Android", h: "30%", c: "bg-purple-300" },
              { name: "Other", h: "60%", c: "bg-green-300" },
            ].map((d) => (
              <div
                key={d.name}
                className="h-full flex flex-col items-center justify-end gap-2 cursor-pointer group"
                onClick={() => alert(`${d.name} traffic: ${d.h}`)}
              >
                <div
                  className={`w-8 rounded-lg ${d.c} opacity-80 group-hover:opacity-100 transition-opacity`}
                  style={{ height: d.h }}
                ></div>
                <div className="text-xs text-gray-500">{d.name}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="text-sm font-medium mb-4">Traffic by Location</div>
          <div className="flex items-center justify-center h-48 gap-8">
            <div className="relative w-32 h-32">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full transform -rotate-90"
              >
                {/* Circumference = 2 * pi * 40 ≈ 251.327 */}

                {/* US - 52.1% -> 130.9 */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeDasharray="130.9 120.4"
                  strokeDashoffset="0"
                  className="text-black dark:text-white"
                />

                {/* Canada - 22.8% -> 57.3 */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeDasharray="57.3 194"
                  strokeDashoffset="-130.9"
                  className="text-blue-300"
                />

                {/* Mexico - 13.9% -> 34.9 */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeDasharray="34.9 216.4"
                  strokeDashoffset="-188.2"
                  className="text-green-300"
                />

                {/* Other - 11.2% -> 28.1 */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeDasharray="28.1 223.2"
                  strokeDashoffset="-223.1"
                  className="text-indigo-200"
                />
              </svg>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-black dark:bg-white"></span>{" "}
                United States 52.1%
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-300"></span>{" "}
                Canada 22.8%
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-300"></span>{" "}
                Mexico 13.9%
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-200"></span>{" "}
                Other 11.2%
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
