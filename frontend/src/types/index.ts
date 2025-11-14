export interface Profile {
  id: number;
  name: string;
  photo: string;
  description: string;
  address: string;
  lat?: number;
  lng?: number;
  email?: string;
  interests?: string[];
}
