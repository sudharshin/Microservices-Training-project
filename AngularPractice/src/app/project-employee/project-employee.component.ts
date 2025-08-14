import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IProject, IProjectEmployee } from '../model/interface/master';
import { MasterService } from '../service/master.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Employee } from '../model/class/Employee';

@Component({
  selector: 'app-project-employee',
  imports: [RouterLink,ReactiveFormsModule,AsyncPipe],
  templateUrl: './project-employee.component.html',
  styleUrl: './project-employee.component.css'
})
export class ProjectEmployeeComponent implements OnInit{
  form:FormGroup=new FormGroup({});
  projectList$:Observable<IProject[]>=new Observable<IProject[]>;
  EmpList$:Observable<Employee[]>=new Observable<Employee[]>;
  ngOnInit(): void {
    this.getAllData();
  }
  initializeForm()
  {
    this.form=new FormGroup({
      empProjectId:new FormControl(0),
      projectId:new FormControl(0),
      empId:new FormControl(0),
      assignedDate:new FormControl(''),
      role:new FormControl(''),
      isActive:new FormControl(false)
    })
  }
  projectEmployeeList=signal<IProjectEmployee[]>([]);
  constructor(private masterSrv:MasterService){
    this.initializeForm();
    this.projectList$=this.masterSrv.getAllProjects();
    this.EmpList$=this.masterSrv.getAllEmp();
  }

  getAllData()
  {
    this.masterSrv.getProjectEmp().subscribe((res:IProjectEmployee[])=>{
      this.projectEmployeeList.set(res);
    })
  }

  onSave()
  {
    const formValue=this.form.value;
    this.masterSrv.saveProjectEmp(formValue).subscribe((res:IProjectEmployee[])=>{
      alert("employee added to project created");
      this.getAllData();
      this.form.reset();
    },
  error=>{
    alert("API error");
  })
  }
}
