import { FC } from "react";
import clsx from "clsx";
import { Button } from "./Button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination: FC<PaginationProps> = ({ currentPage, totalPages, onPageChange, className }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const getVisiblePages = () => {
    if (totalPages <= 7) return pages;

    const visiblePages = new Set<number>([1, totalPages]);

    if (currentPage > 1) visiblePages.add(currentPage - 1);
    visiblePages.add(currentPage);
    if (currentPage < totalPages) visiblePages.add(currentPage + 1);

    if (currentPage <= 4) {
      for (let i = 2; i <= 5; i++) visiblePages.add(i);
      visiblePages.add(6);
    } else if (currentPage >= totalPages - 3) {
      for (let i = totalPages - 4; i <= totalPages - 1; i++) visiblePages.add(i);
      visiblePages.add(totalPages - 5);
    } else {
      for (let i = currentPage - 2; i <= currentPage + 2; i++) visiblePages.add(i);
    }

    return Array.from(visiblePages).sort((a, b) => a - b);
  };

  const visiblePages = getVisiblePages();

  return (
    <nav className={clsx("flex items-center justify-center space-x-1", className)}>
      <Button variant="outline" size="sm" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        Previous
      </Button>

      {visiblePages.map((page, index) => {
        const showEllipsis = index > 0 && page - visiblePages[index - 1] > 1;

        return (
          <div key={page} className="flex items-center">
            {showEllipsis && <span className="px-2 text-gray-500">...</span>}
            <Button variant={currentPage === page ? "primary" : "outline"} size="sm" onClick={() => onPageChange(page)}>
              {page}
            </Button>
          </div>
        );
      })}

      <Button variant="outline" size="sm" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
        Next
      </Button>
    </nav>
  );
};
