import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  login(username:string,password:string){
    if(username==='admin' && password==='1234'){
      localStorage.setItem('loggedIn','true');
      return true;
    }
    return false;
  }

  isLoggedIn(){
    return localStorage.getItem('loggedIn')==='true';
  }

  logout(){
    localStorage.removeItem('loggedIn');
  }
}