import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  name = '';
  age!: number;
  weight!: number;
  error = '';

  constructor(private userService: UserService, private router: Router) {}

  signup() {
    if(this.age < 5 || this.age > 15) {
      this.error = 'Age should be between 5 and 15';
      return;
    }
    this.userService.signup({name: this.name, age: this.age, weight: this.weight})
      .subscribe(res => {
        this.router.navigate(['/dashboard']);
      });
  }
}