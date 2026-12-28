import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Pipe({
  name: 'imageUrl',
})
export class ImageUrlPipe implements PipeTransform {

  transform(value: string | null | undefined): string {

    if (!value) {
      return '/assets/placeholder.png';
    }

    if (value.startsWith('http://') || value.startsWith('https://')) {
      return value;
    }

    return `${environment.imageUrl}${value}`;
  }
}
