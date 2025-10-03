import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { ListProductosComponent } from './components/list-productos/list-productos.component';
import { CrearProductosComponent } from './components/crear-productos/crear-productos.component';
import { EditarProductosComponent } from './components/editar-productos/editar-productos.component';
import { ListUsuariosComponent } from './components/list-usuarios/list-usuarios.component';
import { CrearUsuarioComponent } from './components/crear-usuario/crear-usuario.component';
import { ListVentasComponent } from './components/list-ventas/list-ventas.component';

const routes: Routes = [
  { path: '', component: LoginComponent, pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'productos', component: ListProductosComponent },
  { path: 'crear-producto', component: CrearProductosComponent },
  { path: 'editar/:id', component: EditarProductosComponent },
  { path: 'usuarios', component: ListUsuariosComponent },
  { path: 'crear-usuario', component: CrearUsuarioComponent },
  { path: 'listar-ventas', component: ListVentasComponent},
  
  { path: 'inicio', component: InicioComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
