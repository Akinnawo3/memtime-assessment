import { FC } from "react";

export const Header: FC = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-blue-600">memtime</div>
            <span className="ml-2 text-sm text-gray-500">Time Tracking Demo</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">API: 15 requests/min</div>
          </div>
        </div>
      </div>
    </header>
  );
};
