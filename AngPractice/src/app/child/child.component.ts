import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  @Input()
  childInputProp:String="from child property";
  @Output()
  childOpProperty=new EventEmitter<any>();
  sendData()
  {
    this.childOpProperty.emit("msg from child to parent property");
  }
}
