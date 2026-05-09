import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilmService } from '../../../services/film.service';
import { ProjekcijaService } from '../../../services/projekcija.service';
import { Film } from '../../../models/film.model';
import { Projekcija } from '../../../models/projekcija.model';

@Component({
  selector: 'app-film-detalji',
  imports: [CommonModule, FormsModule],
  templateUrl: './film-detalji.component.html',
  styleUrls: ['./film-detalji.component.css']
})
export class FilmDetaljiComponent implements OnInit {
  film?: Film;
  projekcije: Projekcija[] = [];

  constructor(
    private route: ActivatedRoute,
    private filmService: FilmService,
    private projekcijaService: ProjekcijaService
  ) {}

  ngOnInit(): void {
    const filmId = Number(this.route.snapshot.paramMap.get('id'));

    if (filmId) {
      this.film = this.filmService.getFilmById(filmId); // Assuming this method returns a Film object by ID
      this.projekcije = this.projekcijaService.getProjekcije().filter(p => p.filmId === filmId);
    }
  }
}
