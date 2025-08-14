import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Employee } from '../model/class/Employee';
import { Observable } from 'rxjs';
import { MasterService } from '../service/master.service';
import { AsyncPipe } from '@angular/common';
import { IProject } from '../model/interface/master';

@Component({
  selector: 'app-project-form',
  imports: [RouterLink,ReactiveFormsModule,AsyncPipe],
  templateUrl: './project-form.component.html',
  styleUrl: './project-form.component.css'
})
export class ProjectFormComponent {
  projectForm:FormGroup=new FormGroup({});

  empList$:Observable<Employee[]>=new Observable<[]>;
  constructor(private masterSrv:MasterService,private activateRoute:ActivatedRoute)
  {
    this.empList$=this.masterSrv.getAllEmp();
    this.initilaizeForm();
    this.activateRoute.params.subscribe((res:any)=>{
      if(res.id!=0)
      {
        this.getProject(res.id);
      }
    })
  }
  initilaizeForm(data?:IProject)
  {
    this.projectForm=new FormGroup({
      projectId:new FormControl(data? data.projectId:0,[Validators.required]),
      projectName:new FormControl(data? data.projectName:''),
      clientName:new FormControl(data? data.clientName:''),
      startDate:new FormControl(data? data.startDate:''),
      leadByEmpId:new FormControl(data? data.leadByEmpId:''),
      contactPerson:new FormControl(data? data.contactPerson:''),
      contactNo:new FormControl(data? data.contactNo:''),
      //emailId:new FormControl("",Validators.compose[required,email])
      emailId: new FormControl(data? data.emailId:'', Validators.compose([Validators.required, Validators.email]))

    })
  }
  onSaveProject()
  {
    const formValue=this.projectForm.value;
    this.masterSrv.saveProject(formValue).subscribe((res:IProject)=>{
      this.initilaizeForm(res)
      alert("project created");
      this.projectForm.reset();
    },
    error=>{
      alert("API error");
    }
  )
  }
  getProject(id:number)
        {
          this.masterSrv.getProjectById(id).subscribe((res:IProject)=>{
            this.initilaizeForm(res)
          },
        error=>{
          alert("API error");
        })
        }
   onUpdate()
   {
    const formValue=this.projectForm.value;
    this.masterSrv.updateProject(formValue).subscribe((res:IProject)=>{
      alert("Project updated");
      this.projectForm.reset();
    },error=>{
      alert("API error");
    })
   }
} 