import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Pagination as UIPagination,
} from "@/components/ui/pagination";
import { useTranslation } from "react-i18next";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  perPage?: number;
  onPerPageChange?: (perPage: number) => void;
  totalItems?: number;
  maxVisiblePages?: number;
  perPageOptions?: number[];
  resultsText?: string;
}

function getPageItems(currentPage: number, totalPages: number, maxVisiblePages: number) {
  if (totalPages <= maxVisiblePages) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const siblingCount = Math.max(1, Math.floor((maxVisiblePages - 3) / 2));
  const startPage = Math.max(2, currentPage - siblingCount);
  const endPage = Math.min(totalPages - 1, currentPage + siblingCount);

  const items: Array<number | "ellipsis-start" | "ellipsis-end"> = [1];

  if (startPage > 2) {
    items.push("ellipsis-start");
  }

  for (let page = startPage; page <= endPage; page += 1) {
    items.push(page);
  }

  if (endPage < totalPages - 1) {
    items.push("ellipsis-end");
  }

  items.push(totalPages);

  return items;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  perPage,
  onPerPageChange,
  totalItems,
  maxVisiblePages = 5,
  perPageOptions = [5, 10, 20, 50],
  resultsText,
}: PaginationProps) => {
  const { t } = useTranslation();
  const pageItems = getPageItems(currentPage, totalPages, maxVisiblePages);

  const handlePageClick = (e: React.MouseEvent, page: number) => {
    e.preventDefault();
    onPageChange(page);
  };

  const handlePerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onPerPageChange?.(Number(e.target.value));
  };

  return (
    <div className="flex w-full flex-col gap-4 md:flex-row md:items-center">
      {totalPages > 1 && (
        <UIPagination className="!justify-start md:flex-1">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                text={t("common.previous", "Previous")}
                className="h-10 min-w-10 rounded bg-slate-100 px-3 dark:bg-slate-800"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) onPageChange(currentPage - 1);
                }}
              />
            </PaginationItem>

            {pageItems.map((item) => {
              if (item === "ellipsis-start" || item === "ellipsis-end") {
                return (
                  <PaginationItem key={item}>
                    <PaginationEllipsis className="text-slate-500 dark:text-slate-400 opacity-70" />
                  </PaginationItem>
                );
              }

              return (
                <PaginationItem key={item}>
                  <PaginationLink
                    href="#"
                    className={[
                      "size-10 min-w-10 rounded bg-slate-100 p-0 text-base font-normal dark:bg-slate-800",
                      item === currentPage
                        ? "text-slate-900 dark:text-slate-50"
                        : "text-slate-500 opacity-70 dark:text-slate-400",
                    ].join(" ")}
                    isActive={item === currentPage}
                    onClick={(e) => handlePageClick(e, item)}
                  >
                    {item}
                  </PaginationLink>
                </PaginationItem>
              );
            })}

            <PaginationItem>
              <PaginationNext
                href="#"
                text={t("common.next", "Next")}
                className="h-10 min-w-10 rounded bg-slate-100 px-3 dark:bg-slate-800"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages) onPageChange(currentPage + 1);
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </UIPagination>
      )}
      {onPerPageChange && perPage && (
        <div className="flex items-center gap-2 md:ml-auto">
          <div className="flex h-8 items-center gap-2 rounded bg-slate-100 dark:bg-slate-800 px-3 py-1.5">
            <select
              className="bg-transparent text-sm text-slate-700 dark:text-slate-300 outline-none"
              value={perPage}
              onChange={handlePerPageChange}
            >
              {perPageOptions.map((option) => (
                <option
                  key={option}
                  value={option}
                  className="text-sm font-normal text-slate-700 dark:text-slate-300 dark:bg-slate-800"
                >
                  {option}
                </option>
              ))}
            </select>
          </div>
          {totalItems !== undefined && (
            <span className="whitespace-nowrap text-sm font-normal text-slate-900 dark:text-slate-50">
              {totalItems} {resultsText || t("common.results")}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Pagination;
