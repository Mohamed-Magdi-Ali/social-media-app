import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserData } from '../../models/user-data.interface';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly router = inject(Router)

  private readonly httpClient = inject(HttpClient)
  
  signUp(data: object): Observable<UserData> {
    return this.httpClient.post<UserData>(`${environment.base_url}/users/signup`, data)
  }

  signIn(data: object): Observable<UserData> {
    return this.httpClient.post<UserData>(`${environment.base_url}/users/signin`, data)
  }

  signOut() {
    localStorage.removeItem('socialToken')
    localStorage.removeItem('userData')
    this.router.navigate(["/login"])
  }
}
