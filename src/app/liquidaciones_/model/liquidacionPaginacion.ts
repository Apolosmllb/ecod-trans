import {Liquidacion} from "./liquidacion";

export interface LiquidacionPaginacion{
  data:       Liquidacion[];
  totalPages: number;
  page:       number;
  limit:      number;
  total:      number;
}
