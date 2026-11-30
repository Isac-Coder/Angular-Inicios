import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

interface Producto {
  id: number;
  nombre: string;
}

@Component({
  imports: [RouterOutlet, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})

export class App {
  protected readonly title = signal('angular-test');

  productos: Producto[] = [
    { id: 1, nombre: 'Teclado'},
    { id: 2, nombre: 'Mouse'},
    { id: 3, nombre: 'Monitor'},
  ];

  nuevoNombre = '';
  editandoId: number | null = null;
  nombreEditado = '';

  agregarProducto(): void {
    const nombre = this.nuevoNombre.trim();
    if (!nombre) return;

    const nuevoId = this.productos.length
      ? Math.max(...this.productos.map((producto) => producto.id)) + 1
      : 1;

    this.productos.push({ id: nuevoId, nombre });
    this.nuevoNombre = '';
  }

  comenzarEdicion(producto: Producto): void {
    this.editandoId = producto.id;
    this.nombreEditado = producto.nombre;
  }

  guardarEdicion(): void {
    const nombre = this.nombreEditado.trim();
    if (!nombre || this.editandoId === null) return;

    const producto = this.productos.find((item) => item.id === this.editandoId);
    if (producto) producto.nombre = nombre;
    this.cancelarEdicion();
  }

  cancelarEdicion(): void {
    this.editandoId = null;
    this.nombreEditado = '';
  }

  eliminarProducto(id: number): void {
    this.productos = this.productos.filter((producto) => producto.id !== id);
    if (this.editandoId === id) this.cancelarEdicion();
  }
}