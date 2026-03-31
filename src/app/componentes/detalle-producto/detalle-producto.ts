import { Component, OnInit } from '@angular/core';
import { Producto } from '../../clases/producto';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-detalle-producto',
  imports: [],
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.css',
})
export class DetalleProducto implements OnInit {

  productoEncontrado: Producto | undefined;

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

    constructor(private route: ActivatedRoute) {
    }

    ngOnInit() {
        const id = this.route.paramMap.subscribe(
            (params: ParamMap) => {
              
                const productoId = params.get('id') ? parseInt(params.get('id')!, 10) : null;
                if (productoId !== null) {
                    const producto = this.productos.find(p => p.id === productoId);
                    if (producto) {
                        this.productoEncontrado = producto;
                    }
                }
            }
        );
    }

    
}
