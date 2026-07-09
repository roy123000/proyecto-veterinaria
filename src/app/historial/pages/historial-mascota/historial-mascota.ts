import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-historial-mascota',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historial-mascota.html',
  styleUrl: './historial-mascota.css'
})
export class HistorialMascota {

  historial = [

    {
      mascota: 'Firulais',
      fecha: '09/07/2026',
      diagnostico: 'Vacunación',
      veterinario: 'Dr. Pérez'
    },

    {
      mascota: 'Michi',
      fecha: '05/07/2026',
      diagnostico: 'Control General',
      veterinario: 'Dra. Gómez'
    }

  ];

}