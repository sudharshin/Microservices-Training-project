import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private static BASE_URL='http://localhost:9099';
  constructor(
    private http:HttpClient
  ) { }

  getAllProgress():Observable<any>{
    return this.http.get<String[]>(`${ApiService.BASE_URL}/api/progress`);
  }

  addTask(formData:any):Observable<any>{
    return this.http.post<any>(`${ApiService.BASE_URL}/tasks`,formData);
  }

  getAllTasks():Observable<any>{
    return this.http.get(`${ApiService.BASE_URL}/tasks`);
  }

  getTaskById(id:string):Observable<any>{
    return this.http.get(`${ApiService.BASE_URL}/tasks/${id}`);
  }

  updateTasks(id:string,formData:any):Observable<any>{
    return this.http.put(`${ApiService.BASE_URL}/tasks/${id}`,formData);
  }

  deleteTask(id:string):Observable<any>{
    return this.http.delete(`${ApiService.BASE_URL}/tasks/${id}`);
  }
}
