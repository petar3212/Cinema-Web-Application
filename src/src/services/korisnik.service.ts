import { Injectable } from '@angular/core';
import { Korisnik } from '../models/korisnik.model';

@Injectable({
  providedIn: 'root'
})
export class KorisnikService {
  private korisnici: Korisnik[] = [
    { id: 1, ime: 'Marko', prezime: 'Marković', email: 'marko@example.com', telefon: '065123456', adresa: 'Beograd', omiljeniZanrovi: ['Sci-Fi', 'Akcija'], rezervacije: [] }
  ];

  getKorisnici(): Korisnik[] {
    return this.korisnici;
  }

  getKorisnikById(id: number): Korisnik | undefined {
    return this.korisnici.find(korisnik => korisnik.id === id);
  }

  registrujKorisnika(korisnik: Korisnik): void {
    this.korisnici.push(korisnik);
  }
}