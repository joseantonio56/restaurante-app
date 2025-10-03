import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos.service';

@Component({
  selector: 'app-editar-productos',
  templateUrl: './editar-productos.component.html',
  styleUrls: ['./editar-productos.component.css']
})
export class EditarProductosComponent implements OnInit {

  producto: Producto = {
    id: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: 'Cocina',
    disponible: true
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productosService: ProductosService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.cargarProducto();
  }

  cargarProducto(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.productosService.obtenerProductoPorId(id).subscribe({
        next: (data) => {
          this.producto = data;
        },
        error: (err) => {
          console.error(err);
          this.toastr.error('No se pudo cargar el producto', 'Error');
          this.router.navigate(['/productos']);
        }
      });
    }
  }

  actualizarProducto(): void {
    this.productosService.actualizarProducto(this.producto.id, this.producto).subscribe({
      next: () => {
        this.toastr.success('Producto actualizado correctamente', 'Éxito');
        this.router.navigate(['/productos']);
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Error al actualizar el producto', 'Error');
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/productos']);
  }
}
