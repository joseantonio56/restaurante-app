import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
//toastr
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { CardComponent } from './components/card/card.component';
import { LoginComponent } from './components/login/login.component';
import {HttpClientModule} from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MesasComponent } from './components/mesas/mesas.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { ListProductosComponent } from './components/list-productos/list-productos.component';
import { CrearProductosComponent } from './components/crear-productos/crear-productos.component';
import { EditarProductosComponent } from './components/editar-productos/editar-productos.component';
import { ListUsuariosComponent } from './components/list-usuarios/list-usuarios.component';
import { CrearUsuarioComponent } from './components/crear-usuario/crear-usuario.component';
import { ListVentasComponent } from './components/list-ventas/list-ventas.component';
import { BarraComponent } from './components/barra/barra.component';
import { CocinaComponent } from './components/cocina/cocina.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    CardComponent,
    LoginComponent,
    MesasComponent,
    InicioComponent,
    ListProductosComponent,
    CrearProductosComponent,
    EditarProductosComponent,
    ListUsuariosComponent,
    CrearUsuarioComponent,
    ListVentasComponent,
    BarraComponent,
    CocinaComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot(),
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
