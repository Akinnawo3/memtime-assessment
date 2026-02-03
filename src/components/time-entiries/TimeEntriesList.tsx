import { FC, useState } from "react";
import { useDeleteTimeEntry, useTimeEntries } from "../../hooks/useApi";
import { ErrorMessage } from "../ui/ErrorMessage";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import { Pagination } from "../ui/Pagination";
import { TimeEntryItem } from "./TimeEntryItem";

const PAGE_SIZE = 10;

interface TimeEntriesListProps {
  onEditEntry: (entry: any) => void;
}

export const TimeEntriesList: FC<TimeEntriesListProps> = ({ onEditEntry }) => {
  const [page, setPage] = useState(1);
  const [selectedEntry, setSelectedEntry] = useState<any>(null);

  const {
    data: entries = [],
    isLoading,
    error,
    refetch,
  } = useTimeEntries({
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
    sortBy: "start",
    order: "desc",
  });

  const deleteMutation = useDeleteTimeEntry();

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this time entry?")) {
      try {
        await deleteMutation.mutateAsync(id);
      } catch (error) {
        console.error("Failed to delete time entry:", error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage title={error.message || "Failed to load time entries"} message="There was an error loading your time entries. Please try again." onRetry={() => refetch()} />;
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Comment</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {entries.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                  No time entries found. Create your first time entry above.
                </td>
              </tr>
            ) : (
              entries.map((entry) => <TimeEntryItem key={entry.id} entry={entry} onEdit={onEditEntry} onDelete={handleDelete} />)
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={page}
        totalPages={Math.ceil(100 / PAGE_SIZE)} // Assuming 100 total for demo
        onPageChange={setPage}
      />
    </div>
  );
};
