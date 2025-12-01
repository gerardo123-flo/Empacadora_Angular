import { Component, AfterViewInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { ProveedorService } from '../../services/proveedor';
import { ProveedorDTO } from '../../models/proveedorDTO';

declare const L: any;

@Component({
  selector: 'app-form-agregar-proveedores',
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
  templateUrl: './form-agregar-proveedores.html',
  styleUrls: ['./form-agregar-proveedores.css']
})
export class FormAgregarProveedores implements AfterViewInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private proveedorService = inject(ProveedorService);

  private map: any;
  private marker: any;

  form = this.formBuilder.group({
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    direccion: ['', [Validators.maxLength(200)]],
    telefono: ['', [Validators.maxLength(20)]],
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

    const proveedor: ProveedorDTO = {
      idProveedor: 0,
      nombre: this.form.value.nombre || '',
      direccion: this.form.value.direccion || '',
      telefono: this.form.value.telefono || '',
      latitud: this.form.value.latitud || 0,
      longitud: this.form.value.longitud || 0
    };

    this.proveedorService.postProveedor(proveedor).subscribe({
      next: () => {
        this.router.navigate(['/proveedores']);
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        alert('Ocurrió un error al guardar el proveedor.');
      }
    });
  }
}
