import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {of} from 'rxjs';
import { CustomPipe } from '../custom.pipe';
import { DatecustomPipe } from '../datecustom.pipe';
import { PurePipe } from '../pure.pipe';
import { ImpurePipe } from '../impure.pipe';
@Component({
  selector: 'app-builtinpipe',
  imports: [CommonModule,CustomPipe,DatecustomPipe,PurePipe,ImpurePipe],
  templateUrl: './builtinpipe.component.html',
  styleUrl: './builtinpipe.component.css'
})
export class BuiltinpipeComponent {
  angularPipes:string="pipes to format data in angular templates";
  personData={
    name:'sss',
    age:20,
    city:'chennai'
  }
  currentDate=new Date();
  DatePipe=new Date();
  items=of(['apple','mango','banana','orange']);

  mobileNumber:any=988767865;
  
  //mobilenumber:any=null; 
}
