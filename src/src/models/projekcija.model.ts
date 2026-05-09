export interface Projekcija {
    id: number;
    filmId: number;
    datumVreme: string; // Format: "YYYY-MM-DD HH:mm"
    cena: number;
    status: 'rezervisano' | 'gledano' | 'otkazano';
    ocena?: number; // Ocena od 1 do 5 (opciono)
  }