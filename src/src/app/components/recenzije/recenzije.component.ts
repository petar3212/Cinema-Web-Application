import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recenzije',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './recenzije.component.html',
  styleUrls: ['./recenzije.component.css']
})
export class RecenzijeComponent {
  recenzije = [
    { korisnik: 'Ana', ocena: 5, komentar: 'Odličan film!' },
    { korisnik: 'Marko', ocena: 4, komentar: 'Zanimljiv, ali kraj je mogao biti bolji.' }
  ];

  novaRecenzija = { korisnik: '', ocena: 0, komentar: '' };

  dodajRecenziju() {
    if (this.novaRecenzija.korisnik && this.novaRecenzija.komentar && this.novaRecenzija.ocena > 0) {
      this.recenzije.push({ ...this.novaRecenzija });
      this.novaRecenzija = { korisnik: '', ocena: 0, komentar: '' };
    } else {
      alert('Molimo unesite validne podatke!');
    }
  }
}