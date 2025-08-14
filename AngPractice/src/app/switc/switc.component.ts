import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-switc',
  imports: [CommonModule],
  templateUrl: './switc.component.html',
  styleUrl: './switc.component.css'
})
export class SwitcComponent {
  grade:number=0;
  set(x:number)
  {
    this.grade=x;
  }
}
