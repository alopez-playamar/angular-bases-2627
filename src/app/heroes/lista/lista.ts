import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  public nombreHeroes: string[] = ["Bulma", "Mutenroshi", "Krilim", "Goku", "Vegeta"];
  public heroeEliminado: string= "";

  public eliminaUltimoHeroe(): void {
    this.heroeEliminado = this.nombreHeroes.pop() || "";
  }


}
