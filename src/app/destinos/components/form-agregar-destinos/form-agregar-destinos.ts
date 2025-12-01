import { Component, AfterViewInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { DestinoService } from '../../services/destino';
import { DestinoDTO } from '../../models/destinoDTO';

declare const L: any;

@Component({
  selector: 'app-form-agregar-destinos',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatCardModule,
    RouterLink
  ],
  templateUrl: './form-agregar-destinos.html',
  styleUrls: ['./form-agregar-destinos.css']
})
export class FormAgregarDestinos {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private destinoService = inject(DestinoService);
  private map: any;
  private marker: any;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    direccion: ['', [Validators.maxLength(200)]],
    latitud: [0, [Validators.required]],
    longitud: [0, [Validators.required]]
  });

  ngAfterViewInit(): void {
    this.initMap();
  }

  private initMap(): void {
    const latDefault = 19.8827757;
    const lngDefault = -97.3930378;

    this.map = L.map('map').setView([latDefault, lngDefault], 17);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);

    this.map.on('click', (e: any) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;

      this.form.patchValue({
        latitud: lat,
        longitud: lng
      });

      if (this.marker) {
        this.marker.setLatLng([lat, lng]);
      } else {
        this.marker = L.marker([lat, lng]).addTo(this.map);
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const destino: DestinoDTO = {
      idDestino: 0,
      nombre: this.form.value.nombre || '',
      direccion: this.form.value.direccion || '',
      latitud: this.form.value.latitud || 0,
      longitud: this.form.value.longitud || 0
    };

    this.destinoService.postDestino(destino).subscribe({
      next: () => {
        alert('Destino agregado correctamente');
        this.router.navigate(['/destinos']);
      },
      error: (err) => {
        console.error(err);
        alert('Error al guardar el destino');
      }
    });
  }
}