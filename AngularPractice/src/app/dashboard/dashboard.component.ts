import { Component, OnInit } from '@angular/core';
import { MasterService } from '../service/master.service';
import { IDashboard } from '../model/interface/master';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{
  dashboardData:any;
  constructor(private masterSrv:MasterService){}
  ngOnInit(): void {
   /* this.masterSrv.getDashboardData(obj:IDashboard).subscribe((res:IDashboard)=>{
          //this.projectList=res;
          this.dashboardData=res;
        })*/
       this.masterSrv.getDashboardData().subscribe((res:any)=>{
        this.dashboardData=res;
       })
  }
}
