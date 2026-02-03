import { FC } from "react";
import clsx from "clsx";

interface ErrorMessageProps {
  title?: string;
  message: string;
  variant?: "error" | "warning" | "info";
  className?: string;
  onRetry?: () => void;
}

export const ErrorMessage: FC<ErrorMessageProps> = ({ title, message, variant = "error", className, onRetry }) => {
  const variantClasses = {
    error: "bg-red-50 border-red-200 text-red-800",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };

  return (
    <div className={clsx("rounded-lg border p-4", variantClasses[variant], className)}>
      <div className="flex items-start">
        <div className="flex-1">
          {title && <h3 className="font-semibold mb-1">{title}</h3>}
          <p className="text-sm">{message}</p>
        </div>
        {onRetry && (
          <button onClick={onRetry} className="ml-4 text-sm font-medium hover:underline">
            Try again
          </button>
        )}
      </div>
    </div>
  );
};
