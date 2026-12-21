import { Injectable } from '@angular/core';
import { Personaje } from '../interfaces/personaje';
import { v4 as uuid } from 'uuid';

@Injectable({ providedIn: 'root' })
export class DBZService {
  constructor() { }

  public personajes: Personaje[] = [
    {
      id: uuid(),
      nombre: 'Goku',
      fuerza: 10000
    },
    {
      id: uuid(),
      nombre: 'Krilin',
      fuerza: 800
    },
    {
      id: uuid(),
      nombre: 'Bulma',
      fuerza: 5
    },
    {
      id: uuid(),
      nombre: 'Vegeta',
      fuerza: 9000
    },
    {
      id: uuid(),
      nombre: 'Mutenroshi',
      fuerza: 700
    },
    {
      id: uuid(),
      nombre: 'Son Gohanda',
      fuerza: 7500
    },
    {
      id: uuid(),
      nombre: 'Piccolo',
      fuerza: 6500
    },
    {
      id: uuid(),
      nombre: 'Satán',
      fuerza: 50
    },

  ];

  public addPersonaje(personaje: Personaje): void {
    // this.personajes.push(personaje);
    this.personajes = [...this.personajes, {id: uuid(), nombre: personaje.nombre, fuerza: personaje.fuerza} ];

    console.log(this.personajes);
  }

  public deletePersonajeById(id: string): void {
    this.personajes = this.personajes.filter(personaje => personaje.id !== id);
  }
}
