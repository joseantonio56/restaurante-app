import { Component, OnInit, OnDestroy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthService, Usuario } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit, OnDestroy {
  saludo: string = '';
  usuario: Usuario | null = null;
  private userSubscription!: Subscription;

  constructor(private toastr: ToastrService, private authService: AuthService) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.user$.subscribe((usuario) => {
      this.usuario = usuario;

      if (usuario) {
        const esAdmin = usuario.roles.some((r) => r.nombre === 'ROLE_ADMIN');
        this.saludo = esAdmin ? `Hola Admin ${usuario.username}` : `Hola ${usuario.username}`;
      } else {
        this.saludo = '';
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.toastr.info('Sesión cerrada', 'Logout', {
      timeOut: 3000,
      positionClass: 'toast-top-center',
    });
  }

  ngOnDestroy(): void {
    this.userSubscription.unsubscribe();
  }


  esAdmin(): boolean {
  const usuarioStr = localStorage.getItem('authUser'); // o la clave que uses
  if (!usuarioStr) return false;

  const usuario = JSON.parse(usuarioStr);
  return usuario.roles?.some((r: any) => r.nombre === 'ROLE_ADMIN');
}


}

/*
"¡Listo para continuar!" ,
 "Vamos con la siguiente parte
*/