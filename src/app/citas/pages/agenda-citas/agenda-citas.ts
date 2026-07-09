import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import { CitaService } from './services/cita.service';
import { Cita } from './models/cita.model';
import { EstadoCitaPipe } from '../../../shared/pipes/estado-cita-pipe';
import { ResaltarCitaDirective } from '../../../shared/directives/resaltar-cita';

@Component({
  selector: 'app-agenda-citas',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './agenda-citas.html',
  styleUrl: './agenda-citas.css'
})
export class AgendaCitas {

  citaForm: FormGroup;
  citas: Cita[] = [];

  constructor(
    private fb: FormBuilder,
    private citaService: CitaService
  ) {

    this.citaForm = this.fb.group({
      mascota: ['', Validators.required],
      propietario: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      motivo: ['', Validators.required]
    });

    this.citas = this.citaService.obtenerCitas();

  }

  guardarCita(): void {

    if (this.citaForm.invalid) {
      return;
    }

    const cita: Cita = {
      id: Date.now(),
      estado: 'Pendiente',
      ...this.citaForm.value
    };

    this.citaService.agregarCita(cita);

    this.citas = this.citaService.obtenerCitas();

    this.citaForm.reset();

  }

}