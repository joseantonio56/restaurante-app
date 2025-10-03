import { Component, OnInit } from '@angular/core';
import { MesasService, Mesa } from '../../services/mesas.service';

@Component({
  selector: 'app-mesas',
  templateUrl: './mesas.component.html',
  styleUrls: ['./mesas.component.css']
})
export class MesasComponent implements OnInit {
  mesas: Mesa[] = [];
  mesaSeleccionada: Mesa | null = null;

  constructor(private mesasService: MesasService) {}

  ngOnInit(): void {
    this.cargarMesas();
  }

  cargarMesas(): void {
    this.mesasService.getMesas().subscribe({
      next: (data: Mesa[]) => {
        this.mesas = data;
        this.mesas.forEach(mesa => {
          const keyCocina = `pedido-cocina-mesa-${mesa.numero}`;
          const keyBarra = `pedido-barra-mesa-${mesa.numero}`;
          const pedidoCocina = localStorage.getItem(keyCocina);
          const pedidoBarra = localStorage.getItem(keyBarra);
          if ((pedidoCocina && JSON.parse(pedidoCocina).length) || (pedidoBarra && JSON.parse(pedidoBarra).length)) {
            mesa.estado = 'OCUPADA';
          }
        });
      },
      error: err => console.error('Error al obtener mesas:', err)
    });
  }

  seleccionarMesa(mesa: Mesa): void {
    this.mesaSeleccionada = mesa;
  }

  cerrarSeleccion(): void {
    this.mesaSeleccionada = null;
  }

  onHoverIn(event: Event): void {
    const el = (event.currentTarget || event.target) as HTMLElement;
    el.style.transform = 'scale(1.05)';
    el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    el.style.zIndex = '10';
    el.style.position = 'relative';
  }

  onHoverOut(event: Event): void {
    const el = (event.currentTarget || event.target) as HTMLElement;
    el.style.transform = 'scale(1)';
    el.style.boxShadow = 'none';
    el.style.zIndex = 'auto';
    el.style.position = 'static';
  }

  getColorEstado(estado: string): string {
    switch (estado.toUpperCase()) {
      case 'LIBRE': return '#d4edda'; // verde claro
      case 'OCUPADA': return '#f5c6cb'; // rojo suave
      case 'PEDIDO': return '#fff3cd'; // amarillo claro
      case 'PAGADA': return '#d1ecf1'; // azul claro
      default: return '#e2e3e5'; // gris claro
    }
  }

  enviarCocina(): void {
    if (this.mesaSeleccionada) {
      alert(`Pedido enviado a cocina para mesa ${this.mesaSeleccionada.numero}`);
      this.cerrarSeleccion();
    }
  }

  enviarBarra(): void {
    if (this.mesaSeleccionada) {
      alert(`Pedido enviado a barra para mesa ${this.mesaSeleccionada.numero}`);
      this.cerrarSeleccion();
    }
  }
}
