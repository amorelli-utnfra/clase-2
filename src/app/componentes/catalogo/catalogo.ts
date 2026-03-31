import { Component } from '@angular/core';
import { Producto } from '../../clases/producto';
import { RouterLink, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-catalogo',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {

  productos: Producto[] = [
    {
      id: 1,
      nombre: 'Producto 1',
      precio: 100,
      descripcion: 'Descripción del producto 1'
    },
    {
      id: 2,
      nombre: 'Producto 2',
      precio: 200,
      descripcion: 'Descripción del producto 2'
    },
    {
      id: 3,
      nombre: 'Producto 3',
      precio: 300,
      descripcion: 'Descripción del producto 3'
    }
  ];
}
