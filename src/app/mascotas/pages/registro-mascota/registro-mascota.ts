import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Mascota } from '../../models/mascota.model';
import { MascotaService } from '../../services/mascota.service';

@Component({
  selector: 'app-registro-mascota',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './registro-mascota.html',
  styleUrl: './registro-mascota.css'
})
export class RegistroMascota {

  mascotaForm: FormGroup;

  mascotas: Mascota[] = [];

  constructor(
    private fb: FormBuilder,
    private mascotaService: MascotaService
  ) {

    this.mascotaForm = this.fb.group({

      nombre: ['', Validators.required],
      especie: ['', Validators.required],
      raza: ['', Validators.required],
      edad: [null, [Validators.required, Validators.min(1)]],
      propietario: ['', Validators.required],
      telefono: ['', Validators.required]

    });

  }

  guardarMascota() {

    if (this.mascotaForm.invalid) return;

    const mascota: Mascota = {

      id: Date.now(),

      ...this.mascotaForm.value

    };

    this.mascotaService.agregarMascota(mascota);

    this.mascotas = this.mascotaService.obtenerMascotas();

    alert('Mascota registrada correctamente');

    this.mascotaForm.reset();

  }

}