import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ngstyle',
  imports: [CommonModule],
  templateUrl: './ngstyle.component.html',
  styleUrl: './ngstyle.component.css'
})
export class NgstyleComponent {
  stylecolor:string='pink';
}
