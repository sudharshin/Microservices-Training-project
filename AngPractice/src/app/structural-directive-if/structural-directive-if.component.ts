import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-structural-directive-if',
  imports: [CommonModule,FormsModule],
  templateUrl: './structural-directive-if.component.html',
  styleUrl: './structural-directive-if.component.css'
})
export class StructuralDirectiveIfComponent {
  isChecked:boolean=false;
  isInputbox:boolean=false;
  inputbox1:String="";
  inputbox2:string="";
  onClick()
  {
    this.isChecked=!this.isChecked;
  }
  show()
  {
    this.isInputbox=true;
  }
  hide()
  {
    this.isInputbox=false;
  }
}
