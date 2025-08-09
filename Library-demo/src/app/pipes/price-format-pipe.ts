import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priceFormat',
  standalone: true
})
export class PriceFormatPipe implements PipeTransform {

  transform(value: number | null | undefined, currency: string = 'INR', locale: string = 'en-IN'): string {
    if (value == null || isNaN(Number(value))) return '';
    let formatted = new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
    if (value < 700) {
      formatted += ' (discount applied)';
    }
    return formatted;
  }

}
