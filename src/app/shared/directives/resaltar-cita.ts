import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appResaltarCita]',
  standalone: true
})
export class ResaltarCitaDirective implements OnInit {

  @Input() estado = '';

  constructor(private elemento: ElementRef) {}

  ngOnInit(): void {

    if (this.estado === 'Pendiente') {

      this.elemento.nativeElement.style.backgroundColor = '#fff3cd';
      this.elemento.nativeElement.style.fontWeight = 'bold';

    }

  }

}