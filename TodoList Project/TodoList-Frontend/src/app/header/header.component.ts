import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  currentColor:string = 'blue'; // initial color

  changeColor() {
    // Cycle through a few sample colors
    const colors = ['blue', 'green', 'purple', 'crimson'];
    const index = colors.indexOf(this.currentColor);
    this.currentColor = colors[(index + 1) % colors.length];
  }
}
