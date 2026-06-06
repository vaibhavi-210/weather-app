import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn:'root'
})
export class WeatherService {

  apiKey='924d3d14450ab3729d6a66cc83df65f1';

  constructor(private http:HttpClient){}

  getWeather(city:string){

    return this.http.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`
    );
  }

  getForecast(city:string){

    return this.http.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`
    );
  }
}