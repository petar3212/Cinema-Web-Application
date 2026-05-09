import { Rezervacija } from "./rezervacija.model";

export interface Korisnik {
  id: number;
  ime: string;
  prezime: string;
  email: string;
  telefon: string;
  adresa: string;
  omiljeniZanrovi: string[];
  rezervacije: Rezervacija[];
}