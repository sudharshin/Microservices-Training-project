import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { ActivatedRoute, Router, RouterEvent } from '@angular/router';

@Component({
  selector: 'app-update-task',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './update-task.component.html',
  styleUrl: './update-task.component.css'
})
export class UpdateTaskComponent implements OnInit{
  editTaskForm!: FormGroup;
  progressOptions: string[] = [];
  message: string = '';
  taskId: string = '';

  constructor(
    private apiService: ApiService,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id') || '';

    this.editTaskForm = this.fb.group({
      taskName: [''],
      description: [''],
      progress: ['']
    });

    this.apiService.getAllProgress().subscribe(data => {
      this.progressOptions = data;
    });

   /* this.apiService.getAllTasks().subscribe(tasks => {
      const existing = tasks.find((task: any) => task.id === this.taskId);
      if (existing) {
        this.editTaskForm.patchValue({
          taskName: existing.taskName,
          description: existing.description,
          progress: existing.progress
        });
      }
    });
  }
*/
if(this.taskId)
{
  this.apiService.getTaskById(this.taskId).subscribe(res=>{
    this.editTaskForm.patchValue({
      taskName:res.taskName,
      description:res.description,  
      progress:res.progress
    });
  });
}
}
  handleSubmit(): void {
    if (this.editTaskForm.valid) {
      const formValues = this.editTaskForm.value;

      this.apiService.updateTasks(this.taskId, formValues).subscribe({
        next: (res) => {
          this.message = res.message || 'Task updated successfully!';
          setTimeout(() => {
            this.message = '';
            this.router.navigate(['/tasks']);
          }, 3000);
        },
        error: (err) => {
          console.error(err);
          this.message = 'Error updating task.';
        }
      });
    }
  }
}
