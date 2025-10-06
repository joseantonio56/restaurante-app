import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { Mesa } from '../../services/mesas.service';
import { Producto, CategoriaProducto } from '../../models/producto';
import { VentasService } from '../../services/ventas.service';
import { ToastrService } from 'ngx-toastr';
import { ProductosService } from 'src/app/services/productos.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent implements OnChanges {
  filtroProducto: string = '';

  @Input() smallCard: boolean = false;
  @Input() mesaSeleccionada!: Mesa;

  @Output() cerrar = new EventEmitter<void>();

  productosFiltrados: Producto[] = [];
  categoriaSeleccionada: CategoriaProducto | null = null;

  pedidoCocina: Producto[] = [];
  pedidoBarra: Producto[] = [];

  subtotalCocina: number = 0;
  subtotalBarra: number = 0;

  usuarioId!: number;

  constructor(
    private productosService: ProductosService,
    private ventasService: VentasService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['mesaSeleccionada'] && this.mesaSeleccionada) {
      this.categoriaSeleccionada = null;
      this.cargarPedidos();
      this.calcularSubtotales();
      this.cargarUsuario();
    }
  }

  cargarUsuario() {
    const usuario = localStorage.getItem('authUser');
    if (usuario) {
      const userObj = JSON.parse(usuario);
      this.usuarioId = userObj.id;
    }
  }

  mostrarProductos(categoria: CategoriaProducto) {
    this.categoriaSeleccionada = categoria;
    this.productosService.listarProductosPorCategoria(categoria).subscribe({
      next: productos => {
        this.productosFiltrados = productos.filter(p => p.disponible);
      },
      error: err => console.error('Error cargando productos:', err)
    });
  }

  filtrarProductos() {
    if (!this.categoriaSeleccionada) return;

    this.productosService.listarProductosPorCategoria(this.categoriaSeleccionada).subscribe({
      next: productos => {
        this.productosFiltrados = productos
          .filter(p => p.disponible)
          .filter(p => p.nombre.toLowerCase().includes(this.filtroProducto.toLowerCase()));
      },
      error: err => console.error('Error cargando productos:', err)
    });
  }

  cargarPedidos() {
    if (!this.mesaSeleccionada) return;

    const keyCocina = `pedido-cocina-mesa-${this.mesaSeleccionada.numero}`;
    const keyBarra = `pedido-barra-mesa-${this.mesaSeleccionada.numero}`;

    const pedidoCocinaJson = localStorage.getItem(keyCocina);
    const pedidoBarraJson = localStorage.getItem(keyBarra);

    this.pedidoCocina = pedidoCocinaJson ? JSON.parse(pedidoCocinaJson) : [];
    this.pedidoBarra = pedidoBarraJson ? JSON.parse(pedidoBarraJson) : [];

    if (this.pedidoCocina.length || this.pedidoBarra.length) {
      this.mesaSeleccionada.estado = 'OCUPADA';
    }
  }

  guardarPedidos() {
    if (!this.mesaSeleccionada) return;

    localStorage.setItem(`pedido-cocina-mesa-${this.mesaSeleccionada.numero}`, JSON.stringify(this.pedidoCocina));
    localStorage.setItem(`pedido-barra-mesa-${this.mesaSeleccionada.numero}`, JSON.stringify(this.pedidoBarra));
  }

  agregarProducto(producto: Producto) {
    if (producto.categoria === 'Cocina') {
      this.pedidoCocina.push(producto);
    } else if (producto.categoria === 'Barra') {
      this.pedidoBarra.push(producto);
    }
    this.guardarPedidos();
    this.calcularSubtotales();
    this.mesaSeleccionada.estado = 'OCUPADA';
  }

  eliminarProducto(index: number, categoria: CategoriaProducto) {
    if (categoria === 'Cocina') {
      this.pedidoCocina.splice(index, 1);
    } else if (categoria === 'Barra') {
      this.pedidoBarra.splice(index, 1);
    }
    this.guardarPedidos();
    this.calcularSubtotales();
    if (!this.pedidoCocina.length && !this.pedidoBarra.length) {
      this.mesaSeleccionada.estado = 'LIBRE';
    }
  }

  calcularSubtotales() {
    this.subtotalCocina = this.pedidoCocina.reduce((sum, p) => sum + p.precio, 0);
    this.subtotalBarra = this.pedidoBarra.reduce((sum, p) => sum + p.precio, 0);
  }

  enviarPedido() {
    if (!this.mesaSeleccionada || (!this.pedidoCocina.length && !this.pedidoBarra.length)) return;

    // Generar número incremental de pedido
    let ultimoPedido = Number(localStorage.getItem('ultimo-pedido')) || 0;
    ultimoPedido++;
    localStorage.setItem('ultimo-pedido', ultimoPedido.toString());

    const pedido = {
      id: ultimoPedido,
      mesa: this.mesaSeleccionada.numero,
      usuarioId: this.usuarioId,
      cocina: this.pedidoCocina,
      barra: this.pedidoBarra,
      fecha: new Date().toISOString()
    };

    localStorage.setItem(`pedido-${ultimoPedido}`, JSON.stringify(pedido));

    this.toastr.info(`Pedido #${ultimoPedido} enviado`, 'Info');
    this.mesaSeleccionada.estado = 'OCUPADA';
  }

  cobrar() {
    if (!this.mesaSeleccionada || (!this.pedidoCocina.length && !this.pedidoBarra.length)) return;

    const usuario = localStorage.getItem('authUser');
    if (!usuario) {
      this.toastr.error('Usuario no definido', 'Error');
      return;
    }
    const userObj = JSON.parse(usuario);
    this.usuarioId = userObj.id;

    const detalles = [...this.pedidoCocina, ...this.pedidoBarra].map(p => ({
      productoId: p.id,
      cantidad: 1,
      precioUnitario: p.precio
    }));

    const venta = {
      descripcion: `Pedido mesa ${this.mesaSeleccionada.numero}`,
      numeroMesa: this.mesaSeleccionada.numero,
      usuarioId: this.usuarioId,
      estado: 'PAGADA',
      detalles: detalles
    };

    this.ventasService.registrarVenta(venta).subscribe({
      next: () => {
        this.toastr.success('Venta realizada correctamente', 'Éxito');
        this.mesaSeleccionada.estado = 'LIBRE';
        this.pedidoCocina = [];
        this.pedidoBarra = [];
        this.subtotalCocina = 0;
        this.subtotalBarra = 0;
        localStorage.removeItem(`pedido-cocina-mesa-${this.mesaSeleccionada.numero}`);
        localStorage.removeItem(`pedido-barra-mesa-${this.mesaSeleccionada.numero}`);
        this.cerrar.emit();
        this.router.navigate(['/listar-ventas']);
      },
      error: err => {
        console.error(err);
        this.toastr.error('Error al registrar la venta', 'Error');
      }
    });
  }
}
