import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environments';


@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly baseUrl = environment.apiBaseUrl;
  constructor(public http: HttpClient) {}

  GetAllUsers() {
    return this.http.get(`${this.baseUrl}/users`);
  }

  DeleteUser(userId: string) {
    return this.http.delete(`${this.baseUrl}/users/${userId}`);
  }

  AddUser(user: any) {
    return this.http.post(`${this.baseUrl}/users`, user);
  }

  EditUser(user: any) {
    return this.http.put(`${this.baseUrl}/users/${user.id}`, user);
  }

  IsUserLogin() { return true; }
}
