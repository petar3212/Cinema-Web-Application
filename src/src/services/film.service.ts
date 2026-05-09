import { Component, Injectable } from '@angular/core';
import { Film, Projekcija, Korpa, Korisnik, Recenzija } from '../models/film.model';

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  private filmovi: Film[] = [
    { id: 1, naziv: 'Film 1', opis: 'Opis 1', zanr: 'Akcija', trajanje: 120, reziser: 'Režiser 1',
      glumci: ['Glumac 1', 'Glumac 2'], datumIzlaska: '2023-01-01', projekcije: [], recenzije: [] },
    { id: 2, naziv: 'Film 2', opis: 'Opis 2', zanr: 'Drama', trajanje: 140, reziser: 'Režiser 2',
      glumci: ['Glumac 3', 'Glumac 4'], datumIzlaska: '2023-02-01', projekcije: [], recenzije: [] }
    // Dodaj još filmova da ispuniš minimum 10
  ];
  
  private korisnici: Korisnik[] = [];
  private ulogovanKorisnik: Korisnik | null = null;
  private korisnickaKorpa: Korpa = { projekcije: [], ukupnaCena: 0 };

  getFilmById(filmId: number): Film {
    const film = this.filmovi.find(f => f.id === filmId);
    if (!film) {
      throw new Error(`Film sa ID ${filmId} nije pronađen.`);
    }
    return film;
  }

  getFilmovi(): Film[] {
    return this.filmovi;
  }

  rezervisiProjekciju(filmId: number, projekcijaId: number): void {
    if (!this.ulogovanKorisnik) {
      throw new Error('Morate biti prijavljeni da biste rezervisali projekciju.');
    }
    const film = this.getFilmById(filmId);
    const projekcija = film.projekcije.find(p => p.id === projekcijaId);
    if (projekcija) {
      projekcija.status = 'rezervisano';
      this.korisnickaKorpa.projekcije.push(projekcija);
      this.korisnickaKorpa.ukupnaCena += projekcija.cenaKarte;
    }
  }

  otkaziRezervaciju(projekcijaId: number): void {
    const index = this.korisnickaKorpa.projekcije.findIndex(p => p.id === projekcijaId);
    if (index !== -1) {
      const projekcija = this.korisnickaKorpa.projekcije[index];
      this.korisnickaKorpa.projekcije.splice(index, 1);
      this.korisnickaKorpa.ukupnaCena -= projekcija.cenaKarte;
    }
  }

  dodajRecenziju(filmId: number, recenzija: string, ocena: number): void {
    if (!this.ulogovanKorisnik) {
      throw new Error('Morate biti prijavljeni da biste dodali recenziju.');
    }
    const film = this.getFilmById(filmId);
    film.recenzije.push({ korisnik: this.ulogovanKorisnik.email, komentar: recenzija, ocena });
  }

  prijava(email: string, password: string): boolean {
    const korisnik = this.korisnici.find(k => k.email === email && k.password === password);
    if (korisnik) {
      this.ulogovanKorisnik = korisnik;
      return true;
    }
    return false;
  }

  registracija(user: Korisnik): void {
    this.korisnici.push(user);
  }

  getUser(): Korisnik | null {
    return this.ulogovanKorisnik;
  }

  getKorpa(): Korpa {
    return this.korisnickaKorpa;
  }

  resetujKorpu(): void {
    this.korisnickaKorpa = { projekcije: [], ukupnaCena: 0 };
  }
}

@Injectable({
  providedIn: 'root'
})
export class RezervacijaService {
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

