import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-get-task',
  imports: [CommonModule],
  templateUrl: './get-task.component.html',
  styleUrl: './get-task.component.css'
})
export class GetTaskComponent implements OnInit{
  tasks: any[] = [];
  message: string = '';

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.apiService.getAllTasks().subscribe({
      next: (data) => this.tasks = data,
      error: (err) => console.error('Failed to load tasks:', err)
    });
  }

  deleteTask(id: string): void {
    this.apiService.deleteTask(id).subscribe({
      next: () => {
        this.message = 'Task deleted successfully';
        this.loadTasks(); // Refresh the list
      },
      error: () => this.message = 'Error deleting task'
    });
  }

  updateTask(id: string): void {
    this.router.navigate([`/update-task/${id}`]); // assumes you have an update-task route
  }
}
