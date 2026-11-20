import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-heroe',
  styleUrl: './heroe.css',
  templateUrl: './heroe.html',
})
export class Heroe {

  public nombre: string = "Goku";
  public edad: number = 28;

  public get nombreCapitalizado(): string {
    return this.nombre.toUpperCase();
  }

  public getDescripcionHeroe(): string {
    return `${this.nombre} - ${this.edad}`;
  }

  private getNombrePrivado(): string {
    return 'Kakarot';
  }

  public cambiarNombre() {
    this.nombre = "Vegeta";
  }

  public cambiarEdad() {
    this.edad = 40;
  }

  public restablecerDatos() {
    this.edad = 28;
    this.nombre = "Goku";
  }
}
