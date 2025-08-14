import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactiveform',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './reactiveform.component.html',
  styleUrl: './reactiveform.component.css'
})
export class ReactiveformComponent {
  reactiveForm:FormGroup;

 /*constructor()
  {
    this.reactiveForm=new FormGroup({
      firstname:new FormControl(""),
      lastname:new FormControl(""),
      email:new FormControl(""),
      password:new FormControl(),
      isChecked:new FormControl(true),
      address:new FormGroup({
        city:new FormControl(""),
        street:new FormControl(""),
        pincode:new FormControl("")
      })
    })
    this.reactiveForm.controls['isChecked'].disable();
  }*/
 constructor(private fb:FormBuilder)
 {
  this.reactiveForm=this.fb.group({
    firstname:['',[Validators.required,Validators.pattern("^[a-zA-Z]+$")]],
    lastname:['',[Validators.required,Validators.minLength(5)]],
    email:['',[Validators.required,Validators.email]],
    password:[''],
    isChecked:[''],
    address:this.fb.group({
      city:[''],
      street:[''],
      pincode:['']

    }),
    skills:this.fb.array([])
  })
    this.reactiveForm.controls['isChecked'].disable();
 }
 get skills():FormArray{
  return this.reactiveForm.get("skills") as FormArray;
 }


 newSkill():FormGroup{
  return this.fb.group({
    skill:''
  })
 }
 addSkill()
 {
  this.skills.push(this.newSkill());
 }
 delSkill(ind:number)
 {
  this.skills.removeAt(ind);
 }
  onSubmit()
  {
    console.log(this.reactiveForm.value);
  }
  setAllValues()
  {
  /* this.reactiveForm.setValue({
    firstname:"sudharshini",
    lastname:"kumaresan",
    email:"sss@gmail.com",
    password:123,
    isChecked:true,
    address:{
      city:"Mumbai",
      street:"abc road",
      pincode:630606
    }
   })*/
  }
  setPartialValues()
  {
   /* this.reactiveForm.patchValue({
      firstname:"sudharshini",
    lastname:"kumaresan",
    email:"sss@gmail.com"
    })*/
    //to reset single form control can accesss specific formcontrol in controls property
    this.reactiveForm.controls['firstname'].patchValue('ssss');
  }

  resetForm()
  {
   // this.reactiveForm.reset();
    this.reactiveForm.controls['firstname'].reset();
  }
}
