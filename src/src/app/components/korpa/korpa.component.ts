import { Component, OnInit } from '@angular/core';
import { RezervacijaService } from '../../../services/rezervacija.service';
import { Projekcija } from '../../../models/film.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-korpa',
  imports:[CommonModule],
  templateUrl: './korpa.component.html',
  styleUrls: ['./korpa.component.css']
})
export class KorpaComponent implements OnInit {
  rezervacije: Projekcija[] = [];

  constructor(private rezervacijaService: RezervacijaService) {}

  ngOnInit(): void {
    this.rezervacije = this.rezervacijaService.getRezervacije();
  }

  ukupnaCena(): number {
    return this.rezervacije.reduce((sum, r) => sum + r.cenaKarte, 0);
  }

  obrisiRezervaciju(projekcijaId: number): void {
    this.rezervacijaService.obrisiIzRezervacije(projekcijaId);
    this.rezervacije = this.rezervacijaService.getRezervacije();
  }
}
