import { Injectable } from '@angular/core';
import { Cita } from '../models/cita.model';

@Injectable({
  providedIn: 'root'
})
export class CitaService {

  private citas: Cita[] = [];

  constructor() {}

  obtenerCitas(): Cita[] {
    return this.citas;
  }

  agregarCita(cita: Cita): void {
    this.citas.push(cita);
  }

}
