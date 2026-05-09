import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';  
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { FilmService } from '../services/film.service';
import { ProjekcijaService } from '../services/projekcija.service';
import { KorisnikService } from '../services/korisnik.service';
import { RezervacijaService } from '../services/rezervacija.service';
import { RecenzijaService } from '../services/recenzija.service';


@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, CommonModule, FormsModule, RouterModule, NgModule, FormsModule],  
  providers: [FilmService, ProjekcijaService, KorisnikService, RezervacijaService, RecenzijaService],
  bootstrap: [AppComponent]
})
export class AppModule {}