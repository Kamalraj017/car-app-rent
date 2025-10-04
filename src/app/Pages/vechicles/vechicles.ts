import { Component, inject, OnInit } from '@angular/core';
import { APIResponse, CarModel } from '../../model/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vechicles',
  imports: [FormsModule],
  templateUrl: './vechicles.html',
  styleUrl: './vechicles.css'
})
export class Vechicles implements OnInit {

  newCarObj: CarModel;
  http = inject(HttpClient)
  carList: CarModel[] = [];



  constructor(){
    this.newCarObj = new CarModel();
  }

ngOnInit():void{
  this.getAllCars();

}

getAllCars(){
  this.http.get<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars").subscribe((res:APIResponse)=>{
     this.carList = res.data;

  })
  
}

  onSaveCar(){
    debugger;
    this.http.post<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar",this.newCarObj).subscribe((res:APIResponse)=>{
       debugger;
      if(res.result){
        alert("Vehicle Created Success")
        this.getAllCars();
      } else {
        alert(res.message)
      }

    })

  }

   onupdateCar(){
    debugger;
    this.http.put<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/updateCar",this.newCarObj).subscribe((res:APIResponse)=>{
       debugger;
      if(res.result){
        alert("Vehicle Updated Success")
      } else {
        alert(res.message)
      }

    })

  }


   onDeleteCarById(id:Number){
    debugger;
    this.http.delete<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/DeleteCarbyCarId").subscribe((res:APIResponse)=>{
       debugger;
      if(res.result){
        alert("Vehicle Deleted Success")
      } else {
        alert(res.message)
      }

    })

  }


  onEdit(data: CarModel){
    this.newCarObj = data;

  }
}
