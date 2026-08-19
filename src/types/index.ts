export interface SWCharacter {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  url: string;
}

export interface SWApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: SWCharacter[];
}
