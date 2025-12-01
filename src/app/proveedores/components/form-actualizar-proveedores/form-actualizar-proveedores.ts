import { Component, inject, Input, OnInit } from '@angular/core'; // Usamos Input y OnInit como en tu ejemplo
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

// Angular Material
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

// Servicios y Modelos
import { ProveedorService } from '../../services/proveedor';
import { ProveedorDTO } from '../../models/proveedorDTO';

declare const L: any; // Leaflet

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

  // LÓGICA DE TU EJEMPLO: Recibimos el ID por @Input
  // En tu ruta se llama :id, así que lo mapeamos aquí.
  // IMPORTANTE: Para que esto funcione, en tu app.config.ts debes tener withComponentInputBinding()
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
    // Convertimos el string del input a número
    const id = Number(this.idInput);

    if (id) {
      this.proveedorService.getProveedor(id).subscribe((data) => {
        this.proveedor = data;
        
        // 1. Llenamos el formulario con patchValue (Igual que en estudiantes)
        this.form.patchValue({
          nombre: data.nombre,
          direccion: data.direccion,
          telefono: data.telefono,
          latitud: data.latitud,
          longitud: data.longitud
        });

        // 2. Inicializamos el mapa con las coordenadas que trajimos
        this.initMap(data.latitud || 0, data.longitud || 0);
      });
    }
  }

  private initMap(lat: number, lng: number): void {
    // Si trae coordenadas, usamos esas. Si no, usamos Teziutlán por defecto.
    const latCenter = lat !== 0 ? lat : 19.8827757;
    const lngCenter = lng !== 0 ? lng : -97.3930378;

    this.map = L.map('map').setView([latCenter, lngCenter], 17);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);

    // Si ya tenía ubicación guardada, ponemos el marcador
    if (lat !== 0 && lng !== 0) {
      this.marker = L.marker([lat, lng]).addTo(this.map);
    }

    // Evento Click para mover el marcador y actualizar form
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
      idProveedor: Number(this.idInput), // Usamos el ID del input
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