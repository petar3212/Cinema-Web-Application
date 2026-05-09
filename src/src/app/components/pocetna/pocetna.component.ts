import { Component, OnInit } from '@angular/core';
import { FilmService } from '../../../services/film.service';
import { RezervacijaService } from '../../../services/rezervacija.service';
import { Film, Projekcija } from '../../../models/film.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pocetna',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pocetna.component.html',
  styleUrls: ['./pocetna.component.css']
})
export class PocetnaComponent implements OnInit {
  filmovi: Film[] = [];
  kriterijum: string = '';
  filteredFilms: Film[] = [];

  constructor(private filmService: FilmService, private rezervacijaService: RezervacijaService) {}

  ngOnInit(): void {
    this.filmovi = this.filmService.getFilmovi();
    this.filteredFilms = this.filmovi;
  }

  pretrazi(): void {
    this.filteredFilms = this.filmovi.filter(f => f.naziv.toLowerCase().includes(this.kriterijum.toLowerCase()));
  }

  rezervisi(filmId: number, projekcijaId: number): void {
    this.rezervacijaService.dodajURezervaciju(filmId, projekcijaId);
    alert('Rezervacija uspešno dodata u tabelu rezervacija!');
  }
}
