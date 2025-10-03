export interface Usuario {
  id?: number;
  username: string;
  password?: string;  // solo para creación
  roles: string[];    // siempre string[]
}
