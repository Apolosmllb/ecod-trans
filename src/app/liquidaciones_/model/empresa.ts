import {Viaje} from "../../viajes/model/viaje";

export interface Empresa {
  ruc:          string;
  razon_social: string;
  viajes:       Viaje[];
}
