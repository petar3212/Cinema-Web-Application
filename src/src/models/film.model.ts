
export interface Projekcija {
naziv: any;
  film: string;
  id: number;
  datum: string;
  vreme: string;
  cenaKarte: number;
  status: 'rezervisano' | 'gledano' | 'otkazano';
}

export interface Film {
  id: number;
  naziv: string;
  opis: string;
  zanr: string;
  trajanje: number;
  reziser: string;
  glumci: string[];
  datumIzlaska: string;
  recenzije: Recenzija[];
  projekcije: Projekcija[];
}

export interface Recenzija {
  korisnik: string;
  ocena: number;
  komentar: string;
}

export interface Korpa {
  projekcije: Projekcija[];
  ukupnaCena: number;
}

export interface Korisnik {
  ime: string;
  prezime: string;
  email: string;
  telefon: string;
  adresa: string;
  omiljeniZanrovi: string[];
  password: string;
}
