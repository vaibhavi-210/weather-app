import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  login(username: string, password: string): boolean {

    console.log('Username:', username);
    console.log('Password:', password);

    if (username.trim() === 'admin' && password.trim() === '1234') {
      localStorage.setItem('loggedIn', 'true');
      return true;
    }

    return false;
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('loggedIn') === 'true';
  }

  logout(): void {
    localStorage.removeItem('loggedIn');
  }
}