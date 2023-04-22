import {Viaje} from "./viaje";

export interface ViajePagination{
  data:       Viaje[];
  totalPages: number;
  page:       number;
  limit:      number;
  total:      number;
}
