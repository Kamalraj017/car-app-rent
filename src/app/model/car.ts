 
 
 export class CarModel {
  carId: number;
  brand: string;
  model: string;
  year: number;
  color: string;
  dailyRate: number;
  regNo: string;

  constructor(){
    this.brand = '';
    this.carId = 0;
    this.color = '';
    this.dailyRate = 0;
    this.model = '';
    this.regNo = '';
    this.year = 0;
  }
}

export interface APIResponse{
    
  message: String;
  result: boolean;
  data: any;

}

