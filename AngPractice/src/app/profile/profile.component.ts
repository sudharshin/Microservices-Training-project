import { Component, OnInit } from '@angular/core';
import { SharedDataService } from '../shared-data.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{
  dummyData:any="";
  isEligible:boolean;
  apiData:any;
  constructor(private sharedData:SharedDataService){ 
  this.dummyData=this.sharedData.userData;
  this.isEligible=this.sharedData.isEligibleForSuscription();
  }
  ngOnInit(): void {
    this.getData();
  }
  getData(){
    this.sharedData.getUserData().subscribe(res =>{
      this.apiData=res;
    })
  }
  }
  

