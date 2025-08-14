import { Component, OnInit } from '@angular/core';
import { CrudService } from '../crud.service';
import { Iuser } from '../iuser';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crud',
  imports: [CommonModule],
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.css'
})
export class CRUDComponent implements OnInit {
  apiData:Iuser[]=[];
  constructor(private crud:CrudService,private router:Router){}
  ngOnInit(): void {
    this.getAllData();
  }

  getAllData()
  {
    this.crud.getData().subscribe(res=>{
      this.apiData=res;
    })
  }
  addNewUser()
  {
this.router.navigateByUrl('adduser');
  }
}
