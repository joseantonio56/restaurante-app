import { Component, OnInit } from '@angular/core';
import { UsuariosService } from '../../services/usuarios.service';
import { Usuario } from '../../models/usuario';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list-usuarios',
  templateUrl: './list-usuarios.component.html',
  styleUrls: ['./list-usuarios.component.css']
})
export class ListUsuariosComponent implements OnInit {

  usuarios: Usuario[] = [];

  constructor(
    private usuariosService: UsuariosService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuariosService.listarUsuarios().subscribe({
      next: usuarios => {
        // Convertimos roles de objetos a strings
        this.usuarios = usuarios.map(u => ({
          ...u,
          roles: u.roles.map((r: any) => r.nombre)  // r es any temporal
        }));
      },
      error: () => this.toastr.error('Error al cargar usuarios', 'Error')
    });
  }

eliminarUsuario(username: string): void {
  if (!confirm(`¿Estás seguro de eliminar al usuario ${username}?`)) {
    return;
  }

  this.usuariosService.eliminarUsuario(username).subscribe({
    next: () => {
      this.toastr.success('Usuario eliminado correctamente', 'Éxito');
      this.cargarUsuarios(); // refresca la lista
    },
    error: (err) => {
      console.error(err);
      this.toastr.error('Error al eliminar usuario', 'Error');
    }
  });
}
esAdmin(): boolean {
  const usuarioStr = localStorage.getItem('authUser'); // o la clave que uses
  if (!usuarioStr) return false;

  const usuario = JSON.parse(usuarioStr);
  return usuario.roles?.some((r: any) => r.nombre === 'ROLE_ADMIN');
}


}
