import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'idPipe'
})
export class IdPipePipe implements PipeTransform {

  transform(value: number): string {
    if (value % 2 === 0) {
      return '🐼';
    } else {
      return '🐻';
    }
  }

}
