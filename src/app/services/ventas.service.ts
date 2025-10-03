import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Venta } from '../models/venta';

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private apiUrl = 'http://localhost:9000/api/ventas'; // Ajusta al puerto de tu backend

  constructor(private http: HttpClient) {}

  // Registrar nueva venta
  registrarVenta(venta: any): Observable<any> {
    return this.http.post(this.apiUrl, venta);
  }

  // Listar todas las ventas
  listarVentas(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.apiUrl);
  }
}
