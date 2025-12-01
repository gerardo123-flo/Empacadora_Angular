import { Component, inject, Input, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { DestinoService } from '../../services/destino';
import { DestinoDTO } from '../../models/destinoDTO';

declare const L: any;

@Component({
  selector: 'app-form-actualizar-destinos',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    RouterLink,
    CommonModule
  ],
  templateUrl: './form-actualizar-destinos.html',
  styleUrls: ['./form-actualizar-destinos.css']
})
export class FormActualizarDestinos {
  @Input('id') idInput!: string;

  private router = inject(Router);
  private destinoService = inject(DestinoService);
  private fb = inject(FormBuilder);

  private map: any;
  private marker: any;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    direccion: ['', [Validators.maxLength(200)]],
    latitud: [0, [Validators.required]],
    longitud: [0, [Validators.required]]
  });

  ngOnInit(): void {
    const id = Number(this.idInput);
    
    if (id) {
      this.destinoService.getDestino(id).subscribe(data => {
        this.form.patchValue({
          nombre: data.nombre,
          direccion: data.direccion,
          latitud: data.latitud,
          longitud: data.longitud
        });
        this.initMap(data.latitud || 0, data.longitud || 0);
      });
    }
  }

  private initMap(lat: number, lng: number): void {
    const latCenter = lat !== 0 ? lat : 19.8827757;
    const lngCenter = lng !== 0 ? lng : -97.3930378;

    this.map = L.map('map').setView([latCenter, lngCenter], 17);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);

    if (lat !== 0 && lng !== 0) {
      this.marker = L.marker([lat, lng]).addTo(this.map);
    }

    this.map.on('click', (e: any) => {
      const newLat = e.latlng.lat;
      const newLng = e.latlng.lng;

      this.form.patchValue({
        latitud: newLat,
        longitud: newLng
      });

      if (this.marker) {
        this.marker.setLatLng([newLat, newLng]);
      } else {
        this.marker = L.marker([newLat, newLng]).addTo(this.map);
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const destinoActualizado: DestinoDTO = {
      idDestino: Number(this.idInput),
      nombre: this.form.value.nombre || '',
      direccion: this.form.value.direccion || '',
      latitud: this.form.value.latitud || 0,
      longitud: this.form.value.longitud || 0
    };

    this.destinoService.putDestino(destinoActualizado).subscribe({
      next: () => {
        alert("Destino actualizado correctamente");
        this.router.navigate(['/destinos']);
      },
      error: (err) => {
        console.error(err);
        alert("Error al actualizar");
      }
    });
  }
}