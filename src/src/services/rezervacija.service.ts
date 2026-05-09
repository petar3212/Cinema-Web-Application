import { Injectable } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Film } from "../models/film.model";
import { Projekcija } from "../models/film.model";
import { FilmService } from "./film.service";
@Injectable({
  
  providedIn: 'root'
})
export class RezervacijaService {
  obrisiIzRezervacije(projekcijaId: number) {
    throw new Error('Method not implemented.');
  }
  private rezervacije: Projekcija[] = [];

  constructor(private filmService: FilmService) {}

  dodajURezervaciju(filmId: number, projekcijaId: number): void {
    const film = this.filmService.getFilmById(filmId);
    const projekcija = film.projekcije.find(p => p.id === projekcijaId);
    if (projekcija) {
      this.rezervacije.push(projekcija);
    }
  }

  getRezervacije(): Projekcija[] {
    return this.rezervacije;
  }
}