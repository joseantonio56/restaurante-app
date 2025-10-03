import { Component } from '@angular/core';
import { Mesa } from 'src/app/models/mesa';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {
  mesas: Mesa[] = [
    { id: 1, estado: 'libre', numero: 1 },
    { id: 2, estado: 'ocupada', numero: 2 },
    { id: 3, estado: 'libre', numero: 3 },
  ];

  mesaSeleccionada: Mesa | null = null;

  seleccionarMesa(mesa: Mesa) {
    this.mesaSeleccionada = mesa;
    console.log('Mesa seleccionada:', mesa);
  }

  cerrarSeleccion() {
    this.mesaSeleccionada = null;
  }
}
