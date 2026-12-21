import { Component } from '@angular/core';

@Component({
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
  standalone: false,
})
export class Lista {
  public nombreHeroes: string[] = ["Bulma", "Mutenroshi", "Krilim", "Goku", "Vegeta"];
  public heroeEliminado: string= "";

  public eliminaUltimoHeroe(): void {
    this.heroeEliminado = this.nombreHeroes.pop() || "";
  }


}
