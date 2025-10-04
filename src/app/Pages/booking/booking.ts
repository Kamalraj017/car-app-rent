import { Component, inject, OnInit } from '@angular/core';
import { BookingSerice } from '../../services/booking-serice';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule,DatePipe],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking implements OnInit {

  bookingSrv = inject(BookingSerice);
  carList: any[] = [];
  bookingList: any[] = [];
  bookingForm: FormGroup = new FormGroup({
    customerName: new FormControl(""),
    customerCity: new FormControl(""),
    mobileNo: new FormControl(""),
    email: new FormControl(""),
    carId: new FormControl(""),
    bookingDate: new FormControl(""),
    discount: new FormControl(""),
    totalBillAmount: new FormControl(""),

  })

  ngOnInit(): void {
    this.getCarList();
    this.getBookings();



  }
  getCarList() {
    this.bookingSrv.getAllCars().subscribe((res: any) => {
      this.carList = res.data;

    })
  }

  getBookings() {
    this.bookingSrv.getAllBooking().subscribe((res: any) => {
      this.bookingList = res.data;

    })
  }

  onSave(){
    debugger;
      const formValue = this.bookingForm.value;
      this.bookingSrv.saveBooking(formValue).subscribe((res:any)=>{
        if(res.result){
          alert("Booking Done")
          this.getBookings()
        } else {
          alert(res.message)
      
        }
      })
  }
}






