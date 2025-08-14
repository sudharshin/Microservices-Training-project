import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'datecustom'
})
export class DatecustomPipe implements PipeTransform {

  private DatePipe=new DatePipe('en-US');
  transform(value: any, ...args: any[]): any {
    return this.DatePipe.transform(value,'MM/YYYY');
  }

}
