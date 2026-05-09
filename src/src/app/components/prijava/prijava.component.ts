import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-prijava',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './prijava.component.html',
  styleUrls: ['./prijava.component.css']
})
export class PrijavaComponent {
  korisnik = { email: '', lozinka: '' };

  prijaviSe() {
    if (this.korisnik.email && this.korisnik.lozinka) {
      alert('Uspešno ste se prijavili!');
    } else {
      alert('Molimo unesite ispravne podatke.');
    }
  }
}