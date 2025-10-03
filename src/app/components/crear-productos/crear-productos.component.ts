import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { Producto } from '../../models/producto';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-crear-productos',
  templateUrl: './crear-productos.component.html',
  styleUrls: ['./crear-productos.component.css']
})
export class CrearProductosComponent {

  producto: Omit<Producto, 'id'> = {
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: 'Cocina',
    disponible: true
  };

  constructor(
    private productosService: ProductosService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  crearProducto() {
    this.productosService.crearProducto(this.producto).subscribe({
      next: () => {
        this.toastr.success('Producto creado correctamente', 'Éxito');
        this.router.navigate(['/productos']); // volver a la lista
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Error al crear el producto', 'Error');
      }
    });
  }
}
