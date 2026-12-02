export interface Ievent{
  title:string ;
  description:string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price:number;
}


export interface IUpdateUserPayload {
 title?:string ;
  description?:string;
  category?: string;
  date?: string;
  location?: string;
  total_seats?: number;
  price?:number;
}