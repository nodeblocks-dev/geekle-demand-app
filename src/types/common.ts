import { routes } from "../routes";

export type ErrorMessage = {
  code: string;
  message: string;
};

export type RouteKeys = keyof typeof routes;
export type Routes = Record<RouteKeys, string>;

export type Pagination = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};