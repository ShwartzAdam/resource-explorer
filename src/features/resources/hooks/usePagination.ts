import { useEffect } from "react";
import { paginate, type Paginated } from "../utils/paginate";

// Owns the URL page's validity, not just its clamped display value: when the
// requested page is out of range for the current item count (e.g. a filter
// change shrinks the result set), the clamped page is written back through
// `setPage` so the URL and what's on screen can't drift apart.
export function usePagination<T>(
  items: T[],
  page: number,
  pageSize: number,
  setPage: (page: number) => void,
): Paginated<T> {
  const result = paginate(items, page, pageSize);

  useEffect(() => {
    if (result.page !== page) {
      setPage(result.page);
    }
  }, [result.page, page, setPage]);

  return result;
}
