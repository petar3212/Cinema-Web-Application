import { Injectable } from '@angular/core';
import { Projekcija } from '../models/projekcija.model';

@Injectable({
  providedIn: 'root'
})
export class ProjekcijaService {
  private projekcije: Projekcija[] = [
    { id: 1, filmId: 1, datumVreme: '2025-03-20 19:00', cena: 500, status: 'rezervisano' },
    { id: 2, filmId: 2, datumVreme: '2025-03-21 20:00', cena: 600, status: 'gledano', ocena: 5 }
  ];

  getProjekcije(): Projekcija[] {
    return this.projekcije;
  }

  getProjekcijaById(id: number): Projekcija | undefined {
    return this.projekcije.find(projekcija => projekcija.id === id);
  }

  rezervisiProjekciju(projekcija: Projekcija): void {
    this.projekcije.push(projekcija);
  }
}