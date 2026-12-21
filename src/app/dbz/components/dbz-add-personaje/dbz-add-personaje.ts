import { Component, EventEmitter, Output } from '@angular/core';
import { Personaje } from '../../interfaces/personaje';
import { v4 as uuid } from 'uuid';

@Component({
  selector: 'dbz-add-personaje',
  standalone: false,
  styleUrl: './dbz-add-personaje.css',
  templateUrl: './dbz-add-personaje.html',
})
export class DbzAddPersonaje {

  @Output()
  public onNewPersonaje: EventEmitter<Personaje> = new EventEmitter();

  public personaje: Personaje = {
    id: '',
    nombre: '',
    fuerza: 0
  }

  public addPersonaje(): void {
    // debugger;

    console.log(this.personaje);

    this.onNewPersonaje.emit(
      {
        id: uuid(),
        nombre: this.personaje.nombre,
        fuerza: this.personaje.fuerza
      }
    );

    // Inicializamos personaje
    this.personaje = {
      id: '',
      nombre: '',
      fuerza: 0
    }
  }
}
