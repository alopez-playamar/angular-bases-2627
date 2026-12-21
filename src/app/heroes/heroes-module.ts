import { NgModule } from '@angular/core';

import { Heroe } from './heroe/heroe';
import { Lista } from './lista/lista';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [CommonModule],
  exports: [Heroe, Lista],
  declarations: [Heroe, Lista],
})
export class HeroesModule { }
