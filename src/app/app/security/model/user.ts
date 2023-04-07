export interface User {
  id?: number,
  usuario: string,
  nombre: string,
  contraseña: string,
  rol:string,
  activo?:boolean
}
