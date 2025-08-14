import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnChanges,OnInit,DoCheck,AfterContentInit,AfterViewInit,AfterContentChecked,AfterViewChecked,OnDestroy{

  constructor(private router:Router){
    console.log("constructor called");
  }
  ngDoCheck(): void {
   //use for every change detection
   console.log("3.ngDoCheck called")
  }
  ngAfterContentInit(): void {
    //use for ngcontent called after ng content is initialized
    console.log("4.ngAfterContentInit called")
  }
  ngAfterViewInit(): void {
    //after comp view has initialized
    //used for view child getting rfernece and used for view child
    console.log("6.ngAfterViewInit called")
  }
  ngAfterContentChecked(): void {
    //hook called after ngcontent checked
    console.log("5.ngAfterContentChecked called")
   
  }
  ngAfterViewChecked(): void {
   //after componnet view has been checked
   console.log("7.ngAfterViewChecked called")
  }
  ngOnDestroy(): void {
    //when comp is destroyed
    console.log("8.ngOnDestroy called")
  }
  ngOnInit(): void {
   //use hook for API call
   console.log("2.ngOnInit called")
  }
  //does not get triggered only work with @input 
  ngOnChanges(changes: SimpleChanges): void {
    console.log("1.ngOnchnage called");
  }
  loginData(){
   // this.router.navigateByUrl('/rf');
  
 
   this.router.navigate(['rf']);
  }
}
