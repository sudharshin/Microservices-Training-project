import { Component, computed, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-linkedsignal',
  imports: [],
  templateUrl: './linkedsignal.component.html',
  styleUrl: './linkedsignal.component.css'
})
export class LinkedsignalComponent {
  //writable signal
  quantitySignal=signal(1);
  price=10;
  //computed signal
 /* total=computed(()=>{
    return this.quantitySignal()*this.price;
  })*/
  //linked signal-shorthand syntax
    /*total=linkedSignal(()=>{
      return this.quantitySignal()*this.price;
    })*/
    //linked signal-source and computation
    total=linkedSignal({
      source:this.quantitySignal,
      computation:()=>this.quantitySignal()*this.price
    })
  calculate()
  {
    this.quantitySignal.set(9);
  }
}
