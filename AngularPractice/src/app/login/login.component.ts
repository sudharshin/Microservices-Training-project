import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private router:Router){}
  loginObj:any={
    username:'',
    password:''
  }
  onLogin()
  {
    if(this.loginObj.username=='admin' && this.loginObj.password=="123")
    {
      this.router.navigateByUrl('/dashboard');
    }
    else{
      alert("wrong credentials");
    }
  }
}
