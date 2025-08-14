export interface IApiResponse{
    message:string,
    result:boolean,
    data:any
}

export interface IParentDept{
   departmentId:number,
   departmentName:string,
   departmentLogo:string
}

export interface IChildDept{
    childDeptId:number,
    departmentName:string,
    parentDeptId:number
}
export interface IProjectEmployee{
    empProjectId:number,
    projectId:number,
    empId:number,
    assignedDate:string,
    role:string,
    isActive:string

}
export interface IProject{
    projectId:number,
    projectName:string,
    clientName:string,
    startDate:string,
    leadByEmpId:number,
    contactPerson:string,
    contactNo:string,
    emailId:String
}
export interface IDashboard {
    totalEmployee: number; // Total count of employees
    totalProject: number; // Total count of projects
    recentEmployee: number[]; // Array of recent employees
    recentProjects: number[]; // Array of recent projects
}
