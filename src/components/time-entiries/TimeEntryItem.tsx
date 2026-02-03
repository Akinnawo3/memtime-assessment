import { FC } from "react";
import { format } from "date-fns";
import { TimeEntry } from "../../api/types";

interface TimeEntryItemProps {
  entry: TimeEntry;
  onEdit?: (entry: TimeEntry) => void;
  onDelete?: (id: number) => void;
}

export const TimeEntryItem: FC<TimeEntryItemProps> = ({ entry, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return format(new Date(dateString), "MMM d, yyyy HH:mm");
  };

  const getDuration = () => {
    const start = new Date(entry.start);
    const end = new Date(entry.end);
    const hours = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60));
    const minutes = Math.floor((end.getTime() - start.getTime()) / (1000 * 60)) % 60;
    return `${hours}h ${minutes}m`;
  };

  return (
    <tr className="hover:bg-gray-50 border-b border-gray-200">
      {/* <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{entry.id}</td> */}
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium ">{entry.id}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.taskId}</td>
      <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">{entry.comment}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(entry.start)}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(entry.end)}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getDuration()}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(entry.createdAt)}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex space-x-2">
          {onEdit && (
            <button onClick={() => onEdit(entry)} className="text-blue-600 hover:text-blue-900">
              Edit
            </button>
          )}
          {onDelete && (
            <button onClick={() => onDelete(entry.id)} className="text-red-600 hover:text-red-900">
              Delete
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};
