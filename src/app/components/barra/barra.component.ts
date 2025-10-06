import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-barra',
  templateUrl: './barra.component.html',
  styleUrls: ['./barra.component.css']
})
export class BarraComponent implements OnInit {
  pedidosBarra: any[] = [];

  ngOnInit() {
    this.cargarPedidos();
  }

  cargarPedidos() {
    this.pedidosBarra = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)!;
      if (key.startsWith('pedido-')) {
        const pedido = JSON.parse(localStorage.getItem(key)!);
        if (pedido.barra && pedido.barra.length > 0) {
          this.pedidosBarra.push(pedido);
        }
      }
    }

    // Ordenar por número de pedido (orden de llegada)
    this.pedidosBarra.sort((a, b) => a.id - b.id);
  }

  marcarListo(id: number) {
    this.pedidosBarra = this.pedidosBarra.filter(p => p.id !== id);
    localStorage.removeItem(`pedido-${id}`);
  }

  calcularSubtotal(pedido: any): number {
    return pedido.barra.reduce((sum: number, p: any) => sum + p.precio, 0);
  }
}
