import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({providedIn: 'root'})
export class UserService {
  private api = 'http://localhost:8080/api/users';
  constructor(private http: HttpClient) {}
  signup(user:any) { return this.http.post(`${this.api}/signup`, user); }
  getAllWithFood() { return this.http.get(`${this.api}/all-with-food`); }
}