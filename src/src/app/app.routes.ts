import { RouterModule, Routes } from '@angular/router';
import { PocetnaComponent } from './components/pocetna/pocetna.component';
import { FilmDetaljiComponent } from './components/film-detalji/film-detalji.component';
import { RezervacijeComponent } from './components/rezervacije/rezervacije.component';
import { ProfileComponent } from './components/profil/profil.component';
import { PrijavaComponent } from './components/prijava/prijava.component';
import { NavigacijaComponent } from './components/navigacija/navigacija.component';
import { KorpaComponent } from './components/korpa/korpa.component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  { path: '', component: PocetnaComponent },
  { path: 'pocetna', component: PocetnaComponent },
  { path: 'film-detalji', component: FilmDetaljiComponent },
  { path: 'rezervacije', component: RezervacijeComponent },
  { path: 'profil', component: ProfileComponent },
  { path: 'login', component: PrijavaComponent },
  {path: 'navigacija', component: NavigacijaComponent},
  {path:'korpa', component:KorpaComponent}
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
