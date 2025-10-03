import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { ProductosService } from 'src/app/services/productos.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list-productos',
  templateUrl: './list-productos.component.html',
  styleUrls: ['./list-productos.component.css']
})
export class ListProductosComponent implements OnInit {
  productos: Producto[] = [];

  constructor(private productosService: ProductosService, private toastr:ToastrService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productosService.listarProductos().subscribe({
      next: (res) => this.productos = res,
      error: (err) => console.error(err)
    });
  }
  eliminarProducto(id: number): void {
  if (!confirm('¿Seguro que quieres eliminar este producto?')) return;

  this.productosService.eliminarProducto(id).subscribe({
    next: () => {
      this.toastr.success('Producto eliminado correctamente', 'Éxito');
      this.cargarProductos(); // recarga la lista desde el backend
    },
    error: (err) => {
      console.error(err);
      this.toastr.error('Error al eliminar el producto', 'Error');
    }
  });
}
esAdmin(): boolean {
  const usuarioStr = localStorage.getItem('authUser'); // o la clave que uses
  if (!usuarioStr) return false;

  const usuario = JSON.parse(usuarioStr);
  return usuario.roles?.some((r: any) => r.nombre === 'ROLE_ADMIN');
}

}
