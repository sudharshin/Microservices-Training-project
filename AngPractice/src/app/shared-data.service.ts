import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

//to enable dependency injection(to revieve dependency insteAad of creating dependency manually)
@Injectable({
  providedIn: 'root'
})
export class SharedDataService {
  API_URL="https://jsonplaceholder.typicode.com/users";
  constructor(private http:HttpClient) { }
  getUserData(){
    return this.http.get(this.API_URL);
  }
  userData={
    id:1,
    name:"sss",
    age:20,
    profession:"Developer",
    email:'sss@gmail.com',
    subscription:'basic'
  }
  isEligibleForSuscription()
  {
    if(this.userData.subscription=="basic" && this.userData.email.endsWith("@gmail.com"))
    {
      return true;
    }
    else{
      return false;
    }
  }
}
