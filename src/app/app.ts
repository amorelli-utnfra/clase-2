import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Usuario } from './clases/usuario';
import { Navbar } from "./componentes/navbar/navbar";



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = signal('mi proyecto angular');
  usuario: Usuario = {
    nombre: 'roberto',
    clave: '1234',
  };

  listaUsuarios: Usuario[] = [];

  cambiar(valorDeTitle: string) {
    this.title.set(valorDeTitle);

    this.usuario = {
      nombre: 'nuevo nombre',
      clave: 'nueva clave'
    };

  }

  nuevoUsuario() {
    this.listaUsuarios.push(this.usuario);
}

}

