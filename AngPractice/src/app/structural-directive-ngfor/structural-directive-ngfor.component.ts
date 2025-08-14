import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directive-ngfor',
  imports: [CommonModule],
  templateUrl: './structural-directive-ngfor.component.html',
  styleUrl: './structural-directive-ngfor.component.css'
})
export class StructuralDirectiveNgforComponent {
  emploObj:any[]=[
    {
    empname:"sss",empage:20,empemail:"sss@gmail.com",
    },
    {
      empname:"raja",empage:30,empemail:"raja@gmail.com"
    }
  ]
}
