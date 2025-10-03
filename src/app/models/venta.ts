export interface DetalleVenta {
  id: number;
  productoId: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Venta {
  id: number;
  descripcion: string;
  total: number;
  numeroMesa: number;
  usuarioId: number;
  fechaHora: string;   // lo dejamos como string ISO
  estado: string;
  detalles: DetalleVenta[];
}
