import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { KorisnikService } from '../services/korisnik.service';

 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
odjava() {
throw new Error('Method not implemented.');
}
  title = 'projekat-klojentske-veb-aplikacije-2025';

constructor(private korisnikService: KorisnikService, private router: Router) {}


 
  public doLogout() {
    localStorage.removeItem('active');
    this.router.navigate(['/login']);
  }
}