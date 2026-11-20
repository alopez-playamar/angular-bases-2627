import { Component } from "@angular/core";

@Component({
  selector: 'app-contador',
  standalone: false,
  templateUrl: 'contador.html'
})
export class ContadorComponent {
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
