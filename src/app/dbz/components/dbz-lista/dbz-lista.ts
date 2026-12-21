import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Personaje } from '../../interfaces/personaje';

@Component({
  selector: 'dbz-lista',
  standalone: false,
  styleUrl: './dbz-lista.css',
  templateUrl: './dbz-lista.html',
})
export class DbzLista {

  @Output()
  public onDeletePersonaje: EventEmitter<string> = new EventEmitter();

  @Input()
  public listaPersonajes: Personaje[] = [
  ]

  public deletePersonaje(id: string): void {
    this.onDeletePersonaje.emit(id);
  }
}
