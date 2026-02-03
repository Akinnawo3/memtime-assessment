import { FC } from "react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";

export const Sidebar: FC = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Client Hierarchy", icon: "🏢" },
    { path: "/time-entries", label: "Time Entries", icon: "⏱️" },
    { path: "/new-entry", label: "New Time Entry", icon: "➕" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)]">
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link key={item.path} to={item.path} className={clsx("flex items-center px-4 py-3 rounded-lg transition-colors", isActive ? "bg-blue-50 text-blue-700 border border-blue-100" : "text-gray-700 hover:bg-gray-50")}>
              <span className="mr-3 text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-8 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          <p className="font-medium mb-1">API Status</p>
          <p className="text-green-600">● Connected</p>
          <p className="mt-2">Rate limit: 15/min</p>
        </div>
      </div>
    </aside>
  );
};
