import {Image} from "./image";

export interface ViajeAdd{

  fecha: Date,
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
  operativo?:string,
  observacion?: string
  guiaImages?:Image[]

}
