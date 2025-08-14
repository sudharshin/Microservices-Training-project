import { Component, OnInit } from '@angular/core';
import { NgForm,FormsModule} from '@angular/forms';
import { ApiService } from '../api.service';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-task',
  imports: [FormsModule,CommonModule],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.css'
})
export class CreateTaskComponent implements OnInit{
  
  constructor(
    private apiService:ApiService,
    private router:Router
  ){}
  progressOptions: string[] = [];

  //task = {
    taskName:string= '';
    description:string= '';
    progress:string='';

    message:string='';
  //};

 
  ngOnInit(): void {
    this.apiService.getAllProgress().subscribe(data => {
      this.progressOptions = data;
    });
  }

  onSubmit(form: NgForm): void {
    //const taskData = new FormData();
     // taskData.append('name', this.name);
      //taskData.append('description', this.description);
      //taskData.append('progress', JSON.stringify(this.progress));
      if (form.valid) {
        const taskData = {
          taskName: this.taskName,
          description: this.description,
          progress: this.progress
        };
      this.apiService.addTask(taskData).subscribe({
        next: (res) => {
          this.message = res.message || 'Task added to todolist';
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 3000);
        },
        error: (error) => {
          console.log(error);
          this.message = "Submission failed. Please check your input format!";
        }
      });
      form.resetForm();
    }
  }
}
