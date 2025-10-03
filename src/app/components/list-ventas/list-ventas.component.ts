import { Component, OnInit } from '@angular/core';
import { VentasService } from '../../services/ventas.service';
import { Venta } from '../../models/venta';
import { PlantillaPdf } from 'src/app/pdf/plantilla';

@Component({
  selector: 'app-list-ventas',
  templateUrl: './list-ventas.component.html',
  styleUrls: ['./list-ventas.component.css']
})
export class ListVentasComponent implements OnInit {
  ventas: Venta[] = [];
  ventasFiltradas: Venta[] = [];

  fechaInicio: string | null = null;
  fechaFin: string | null = null;
  usuarioIdFiltro: number | null = null;

  constructor(private ventasService: VentasService) {}

  ngOnInit(): void {
    this.cargarVentas();
  }

  cargarVentas(): void {
    this.ventasService.listarVentas().subscribe({
      next: (data) => {
        this.ventas = data;
        this.ventasFiltradas = [...this.ventas]; // copia inicial
      },
      error: (err) => {
        console.error('Error al cargar ventas', err);
      }
    });
  }

  aplicarFiltro(): void {
    let filtradas = [...this.ventas];

    if (this.usuarioIdFiltro) {
      filtradas = filtradas.filter(v => v.usuarioId === this.usuarioIdFiltro);
    }

    if (this.fechaInicio) {
      const inicio = new Date(this.fechaInicio + 'T00:00:00');
      filtradas = filtradas.filter(v => new Date(v.fechaHora) >= inicio);
    }

    if (this.fechaFin) {
      const fin = new Date(this.fechaFin + 'T23:59:59');
      filtradas = filtradas.filter(v => new Date(v.fechaHora) <= fin);
    }

    this.ventasFiltradas = filtradas;
  }

  limpiarFiltro(): void {
    this.fechaInicio = null;
    this.fechaFin = null;
    this.usuarioIdFiltro = null;
    this.ventasFiltradas = [...this.ventas];
  }

  getEstadoTexto(estado: string): string {
    switch (estado) {
      case 'pendiente':
        return 'Pagada';
      default:
        return estado;
    }
  }

  esAdmin(): boolean {
    const usuarioStr = localStorage.getItem('authUser');
    if (!usuarioStr) return false;

    const usuario = JSON.parse(usuarioStr);
    return usuario.roles?.some((r: any) => r.nombre === 'ROLE_ADMIN');
  }

  generarPdf(venta: Venta): void {
    if (!venta) {
      console.error('No se proporcionó ninguna venta para generar el PDF.');
      return;
    }
    PlantillaPdf.generarVentaPDF(venta);
  }
}
