import { Component, OnInit } from '@angular/core';
import { FilmService } from '../../services/film.service';
import { Film } from '../../models/film.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pretraga',
  imports:[FormsModule, CommonModule],
  templateUrl: './pretraga.component.html',
  styleUrls: ['./pretraga.component.css']

})
export class PretragaComponent implements OnInit {
  filmovi: Film[] = [];
  kriterijum: string = '';
  filteredFilms: Film[] = [];

  constructor(private filmService: FilmService) { }

  ngOnInit(): void {
    this.filmovi = this.filmService.getFilmovi();
    this.filteredFilms = this.filmovi;
  }

  pretrazi(): void {
    if (this.kriterijum.trim() === '') {
      this.filteredFilms = this.filmovi;
    } else {
      this.filteredFilms = this.filmovi.filter(film =>
        film.naziv.toLowerCase().includes(this.kriterijum.toLowerCase()) ||
        film.opis.toLowerCase().includes(this.kriterijum.toLowerCase()) ||
        film.zanr.toLowerCase().includes(this.kriterijum.toLowerCase()) ||
        film.reziser.toLowerCase().includes(this.kriterijum.toLowerCase()) ||
        film.glumci.some(glumac => glumac.toLowerCase().includes(this.kriterijum.toLowerCase())) ||
        film.datumIzlaska.includes(this.kriterijum)
      );
    }
  }
}