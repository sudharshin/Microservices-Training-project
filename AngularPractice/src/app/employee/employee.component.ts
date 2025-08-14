import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../service/master.service';
import { IApiResponse, IChildDept, IParentDept } from '../model/interface/master';
import { Employee } from '../model/class/Employee';
import { Subscription } from 'rxjs/internal/Subscription';

@Component({
  selector: 'app-employee',
  imports: [CommonModule,FormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class EmployeeComponent implements OnInit{

  constructor(private masterSrv:MasterService){}
  isFormVisible=signal<boolean>(false);
  parentDeptList=signal<IParentDept[]>([]);
  childDeptList=signal<IChildDept[]>([]);
  employeeList=signal<Employee[]>([]);
  parentDeptId:number=0;

  employeeObj:Employee=new Employee();
  
  parentDept:string='';

  ngOnInit(): void {
    this.getParentDept();
    this.getAllEmployees();
  }
  getParentDept()
  {
      this.masterSrv.getAllDept().subscribe(
        (res:IApiResponse)=>{
          this.parentDeptList.set(res.data);
    })
  }
  onParentDeptChange()
  {
    this.masterSrv.getChildDeptById(this.parentDeptId).subscribe((res:IApiResponse)=>{
      this.childDeptList.set(res.data);
    })
  }
  onSave()
  {
    this.masterSrv.saveEmp(this.employeeObj).subscribe((res:IApiResponse)=>{
      alert("Employee created");
      this.getAllEmployees();
      this.employeeObj=new Employee();
    },
    error=>{
      alert("API error");
    })
  }
  getAllEmployees()
  {
    this.masterSrv.getAllEmp().subscribe((res:Employee[])=>{
      this.employeeList.set(res);
    })
  }
  onEdit(data:Employee)
  {
    this.employeeObj=data;
    this.isFormVisible.set(true);
  }
  onUpdate()
  {
    this.masterSrv.editEmp(this.employeeObj).subscribe((res:IApiResponse)=>{
      alert("employee updaated")
      this.getAllEmployees();
      this.employeeObj=new Employee();
    },
  error=>{
    alert("API error");
  })
  }
 onDelete(id:number)
  {
    const isDelete=confirm("Are you sure want to delete");
    if(isDelete)
    {
      this.masterSrv.deleteEmp(id).subscribe((res:IApiResponse)=>{
        alert("Employee deleted");
        this.getAllEmployees();
      },
      error=>{
        alert("API error");
      })
    }
  }
}