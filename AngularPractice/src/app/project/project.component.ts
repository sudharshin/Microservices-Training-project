import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IProject } from '../model/interface/master';
import { MasterService } from '../service/master.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-project',
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent implements OnInit{
  //projectList:IProject[]=[];
  projectList=signal<IProject[]>([]);
  ngOnInit(): void {
   this.getAllProj();
  }
  constructor(private masterSrv:MasterService,private router:Router){}
  
  getAllProj()
  {
    this.masterSrv.getAllProjects().subscribe((res:IProject[])=>{
      //this.projectList=res;
      this.projectList.set(res);
    })
  }
  onEdit(id:number)
  {
    this.router.navigate(['/new-project',id]);
  }
}
