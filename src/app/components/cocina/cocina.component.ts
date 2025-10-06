import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cocina',
  templateUrl: './cocina.component.html',
  styleUrls: ['./cocina.component.css']
})
export class CocinaComponent implements OnInit {
  pedidosCocina: any[] = [];

  ngOnInit() {
    this.cargarPedidos();
  }

  cargarPedidos() {
    this.pedidosCocina = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)!;
      if (key.startsWith('pedido-')) {
        const pedido = JSON.parse(localStorage.getItem(key)!);
        if (pedido.cocina && pedido.cocina.length > 0) {
          this.pedidosCocina.push(pedido);
        }
      }
    }

    this.pedidosCocina.sort((a, b) => a.id - b.id);
  }

  marcarListo(id: number) {
    this.pedidosCocina = this.pedidosCocina.filter(p => p.id !== id);
    localStorage.removeItem(`pedido-${id}`);
  }

  calcularSubtotal(pedido: any): number {
    return pedido.cocina.reduce((sum: number, p: any) => sum + p.precio, 0);
  }
}
