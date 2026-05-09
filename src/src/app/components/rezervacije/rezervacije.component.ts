import { Injectable } from '@angular/core';
import { FilmService } from '../../../services/film.service';
import { Projekcija } from '../../../models/film.model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-rezervacije',
  imports:[CommonModule],
  templateUrl: './rezervacije.component.html',
  styleUrls: ['./rezervacije.component.css']
})
export class RezervacijeComponent {
rezervacije: any;
obrisiRezervaciju(arg0: any) {
throw new Error('Method not implemented.');
}
}

export class RezervacijaService {
  private rezervacije: Projekcija[] = [];

  constructor(private filmService: FilmService) {}

  dodajURezervaciju(filmId: number, projekcijaId: number): void {
    const film = this.filmService.getFilmById(filmId);
    if (!film) {
      console.error(`Film sa ID ${filmId} nije pronađen.`);
      return;
    }
    
    const projekcija = film.projekcije.find(p => p.id === projekcijaId);
    if (!projekcija) {
      console.error(`Projekcija sa ID ${projekcijaId} nije pronađena.`);
      return;
    }
    
    if (projekcija.status === 'rezervisano') {
      console.warn('Ova projekcija je već rezervisana.');
      return;
    }
    
    projekcija.status = 'rezervisano';
    this.rezervacije.push(projekcija);
  }

  otkaziRezervaciju(projekcijaId: number): void {
    const index = this.rezervacije.findIndex(p => p.id === projekcijaId);
    if (index !== -1) {
      this.rezervacije[index].status = 'otkazano';
      this.rezervacije.splice(index, 1);
    }
  }

  getRezervacije(): Projekcija[] {
    return this.rezervacije;
  }
}
