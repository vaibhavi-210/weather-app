import { Component, OnInit } from '@angular/core';
import { Subject, debounceTime } from 'rxjs';
import { WeatherService } from '../../services/weather';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector:'app-dashboard',
  standalone:true,
  imports:[FormsModule,CommonModule],
  templateUrl:'./dashboard.html'
})
export class DashboardComponent implements OnInit{

  city='Bengaluru';

  weather:any;
  forecast:any;

  loading=false;
  error=false;

  searchSubject=new Subject<string>();

  constructor(
    private weatherService:WeatherService
  ){}

  ngOnInit(){

  this.city = 'Bengaluru';

  this.loadWeather();

  this.searchSubject
    .pipe(debounceTime(500))
    .subscribe(city=>{
      this.city = city;
      this.loadWeather();
    });
}

  search(event:any){

  const city = event.target.value;

  if(city.length < 3){
    return;
  }

  this.searchSubject.next(city);
}

  loadWeather(){

    this.loading=true;
    this.error=false;

    this.weatherService.getWeather(this.city)
      .subscribe({
        next:(res)=>{
          this.weather=res;
          this.loading=false;
        },
        error:()=>{
          this.error=true;
          this.loading=false;
        }
      });

    this.weatherService.getForecast(this.city)
      .subscribe(res=>{
        this.forecast=res;
      });
  }
}