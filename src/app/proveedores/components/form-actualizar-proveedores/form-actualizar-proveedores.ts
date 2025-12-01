import { Component, inject, Input, OnInit } from '@angular/core'; 
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ProveedorService } from '../../services/proveedor';
import { ProveedorDTO } from '../../models/proveedorDTO';

declare const L: any; 

@Component({
  selector: 'app-form-actualizar-proveedores',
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
  templateUrl: './form-actualizar-proveedores.html',
  styleUrls: ['./form-actualizar-proveedores.css']
})
export class FormActualizarProveedores implements OnInit {
  @Input('id') idInput!: string; 
  private router = inject(Router);
  private proveedorService = inject(ProveedorService);
  private fb = inject(FormBuilder);

  proveedor!: ProveedorDTO;
  private map: any;
  private marker: any;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    direccion: ['', [Validators.maxLength(200)]],
    telefono: ['', [Validators.maxLength(20)]],
    latitud: [0, [Validators.required]],
    longitud: [0, [Validators.required]]
  });

  constructor() {}

  ngOnInit(): void {
    const id = Number(this.idInput);

    if (id) {
      this.proveedorService.getProveedor(id).subscribe((data) => {
        this.proveedor = data;
        this.form.patchValue({
          nombre: data.nombre,
          direccion: data.direccion,
          telefono: data.telefono,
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
    if (!this.form.valid) {
      return;
    }

    const proveedorActualizado: ProveedorDTO = {
      idProveedor: Number(this.idInput), 
      nombre: this.form.value.nombre || '',
      direccion: this.form.value.direccion || '',
      telefono: this.form.value.telefono || '',
      latitud: this.form.value.latitud || 0,
      longitud: this.form.value.longitud || 0
    };

    this.proveedorService.putProveedor(proveedorActualizado).subscribe({
      next: () => {
        alert("Proveedor actualizado correctamente");
        this.router.navigate(['/proveedores']);
      },
      error: (err) => {
        console.error(err);
        alert("Error al actualizar el proveedor");
      }
    });
  }
}