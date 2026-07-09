import { Injectable } from '@angular/core';
import { Mascota } from '../models/mascota.model';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {

  private mascotas: Mascota[] = [];

  obtenerMascotas(): Mascota[] {
    return this.mascotas;
  }

  agregarMascota(mascota: Mascota): void {
    this.mascotas.push(mascota);
  }

}