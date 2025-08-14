import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../user';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-templateform',
  imports: [FormsModule,JsonPipe],
  templateUrl: './templateform.component.html',
  styleUrl: './templateform.component.css'
})

//can set userobj default value as per user model in ngoninit method
export class TemplateformComponent implements OnInit{
  //default values inside ngOninit
  ngOnInit(): void {
    /*this.userObject={
      firstName:"sudha",
      lastName:"Kumaresan",
      email:"sss@gmail.com",
      pass:12345,
      isCheck:true,
      
    }*/
  }
  setValues(userForm:NgForm){
    let obj={
      firstName:"sudha",
      lastName:"Kumaresan",
      email:"sss@gmail.com",
      pass:1234,
      isCheck:true
    }
  userForm.setValue(obj);
  }

  patchValues(userForm:NgForm)
  {
    let obj={
      firstName:"sudha",
      lastName:"Kumaresan",
      email:"sss@gmail.com"
    }
    userForm.control.patchValue(obj);
  }
  
  resetValues(userForm:NgForm)

  {
    userForm.reset();
    //userForm.resetForm();
  }

  userObject:User={};
  onSubmit(userForm:NgForm)
  {
    console.log(userForm.value);
  }
}
