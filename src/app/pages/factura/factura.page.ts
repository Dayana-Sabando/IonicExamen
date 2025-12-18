import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-factura',
  templateUrl: './factura.page.html',
  styleUrls: ['./factura.page.scss'],
  standalone: false
})
export class FacturaPage implements OnInit {

  factura = {
    nombre_mercaderia: '',
    cantidad: 0,
    precio: 0
  };

  total: number = 0;

  constructor() { }

  ngOnInit() {}

  calcularTotal(formulario: NgForm) {
    if (formulario.valid) {
      this.total = this.factura.cantidad * this.factura.precio;
    }
  }

}