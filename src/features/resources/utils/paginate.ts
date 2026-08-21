export const PAGE_SIZE = 10;

export interface Paginated<T> {
  items: T[];
  page: number;
  pageCount: number;
  totalCount: number;
}

export function paginate<T>(items: T[], page: number, pageSize: number): Paginated<T> {
  const totalCount = items.length;
  const pageCount = Math.max(1, Math.ceil(totalCount / pageSize));
  const clampedPage = Math.min(Math.max(page, 1), pageCount);
  const start = (clampedPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page: clampedPage,
    pageCount,
    totalCount,
  };
}
