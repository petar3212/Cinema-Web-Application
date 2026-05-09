import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-registracija',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ReactiveFormsModule],
  templateUrl: './registracija.component.html',
  styleUrls: ['./registracija.component.css']
})
export class RegistracijaComponent {
registracijaForm: any;
onSubmit() {
throw new Error('Method not implemented.');
}
  korisnik = { ime: '', prezime: '', email: '', lozinka: '' };

  registrujSe() {
    if (this.korisnik.ime && this.korisnik.prezime && this.korisnik.email && this.korisnik.lozinka) {
      alert('Uspešno ste se registrovali!');
    } else {
      alert('Molimo unesite ispravne podatke.');
    }
  }
}