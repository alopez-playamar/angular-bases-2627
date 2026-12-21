// Angular
import { Component, signal } from '@angular/core';

// Módulos
import { ContadorModule } from './contador/contador.module';
import { HeroesModule } from './heroes/heroes-module';
import { DbzModule } from './dbz/dbz-module';

// Componentes

@Component({
  imports: [ContadorModule, HeroesModule, DbzModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // protected readonly title = signal('02-bases');
  private valorInicial = 10;
  public title: string = "Antonio López";
  public contador: number = this.valorInicial;
  public valorPaso: number = 15;

  incrementarPor(paso: number): void {
    this.contador += paso;
  }

  decrementarPor(paso: number): void {
    this.contador -= paso;
  }

  resetContador(): void {
    this.contador = this.valorInicial;
  }
}
