import { Component } from '@angular/core';
import { UsuariosService } from '../../services/usuarios.service';
import { Usuario } from '../../models/usuario';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crear-usuario',
  templateUrl: './crear-usuario.component.html',
  styleUrls: ['./crear-usuario.component.css']
})
export class CrearUsuarioComponent {

  usuario: Usuario = { username: '', password: '', roles: [] };
  rolSeleccionado: string = 'ROLE_USER';
  rolesDisponibles: string[] = ['ROLE_ADMIN', 'ROLE_USER'];

  constructor(
    private usuariosService: UsuariosService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  guardarUsuario(): void {
    this.usuario.roles = [this.rolSeleccionado];

    this.usuariosService.crearUsuario(this.usuario).subscribe({
      next: () => {
        this.toastr.success('Usuario creado correctamente', 'Éxito');
        this.router.navigate(['/usuarios']);
      },
      error: () => this.toastr.error('Error al crear usuario', 'Error')
    });
  }

  cancelar(): void {
    this.router.navigate(['/listar-usuarios']);
  }
}
