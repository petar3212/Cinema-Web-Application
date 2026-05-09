import { Injectable } from '@angular/core';
import { Recenzija } from '../models/recenzija.model';

@Injectable({
  providedIn: 'root'
})
export class RecenzijaService {
  private recenzije: Recenzija[] = [];

  getRecenzije(): Recenzija[] {
    return this.recenzije;
  }

  dodajRecenziju(recenzija: Recenzija): void {
    this.recenzije.push(recenzija);
  }
}