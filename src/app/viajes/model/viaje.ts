import {Image} from "./image";
import {CreatedBy} from "./createdBy";

export interface Viaje{
  id: number,
  fecha: Date,
  empresaRuc?: string;
  noGuiaRemision: string,
  guiaEdcotrans: string,
  guiaTerceros: string,
  tracto: string,
  tolva: string,
  conductor: string,
  ticket: string,
  pesoBruto: number,
  tara: number,
  pesoNeto: number,
  balCliente:number,
  observacion?: string,
  operativo:string,
  guiaImages?:Image[],
  user:CreatedBy;
}
