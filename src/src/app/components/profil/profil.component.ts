import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfileComponent {
  user = {
    ime: 'Petar',
    prezime: 'Petrović',
    email: 'petar@email.com',
    telefon: '0612345678',
    omiljeniFilmovi: ['Akcija', 'Drama']
  };

  editMode = false;

  toggleEdit() {
    this.editMode = !this.editMode;
  }

  saveChanges() {
    this.editMode = false;
    alert('Podaci su sačuvani!');
  }
}