export interface ApiResponseBase<T = unknown> {
  success: boolean;
  message: string;
  response_code: number;
  data: T | null;
}

export interface Pagination {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
}

export interface PaginatedData<T> {
  items: T[];
  pagination: Pagination;
}

export type ApiOk<T> = ApiResponseBase<T>;
export type ApiErr = ApiResponseBase<null>;
