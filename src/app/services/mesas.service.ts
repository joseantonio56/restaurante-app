// src/app/services/mesas.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Mesa {
  id?: number;
  numero: number;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class MesasService {

  private apiUrl = 'http://localhost:9000/api'; // Ajusta si tu backend tiene otro puerto

  constructor(private http: HttpClient) { }

  // Listar mesas
  getMesas(): Observable<Mesa[]> {
    return this.http.get<Mesa[]>(`${this.apiUrl}/mesas`);
  }

  // Cambiar estado de mesa
  cambiarEstadoMesa(numero: number, nuevoEstado: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/mesas/${numero}/estado`, {
      nuevoEstado: nuevoEstado
    });
  }

  // Liberar mesa
  liberarMesa(numero: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/mesas/${numero}/liberar`, {});
  }
}
