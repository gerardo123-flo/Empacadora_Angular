import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ProveedorService } from '../../services/proveedor';
import { ProveedorDTO } from '../../models/proveedorDTO';

declare const L: any;

@Component({
  selector: 'app-list-proveedores',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule, 
    MatButtonModule, 
    MatIconModule,  
    MatCardModule    
  ],
  templateUrl: './list-proveedores.html',
  styleUrls: ['./list-proveedores.css']
})
export class ListProveedores implements OnInit {

  private proveedorService = inject(ProveedorService);
  displayedColumns: string[] = ['nombre', 'direccion', 'telefono', 'acciones'];
  dataSource: ProveedorDTO[] = [];
  private map: any;
  private markersGroup: any; 

  ngOnInit(): void {
    this.cargarProveedores();
  }

  cargarProveedores() {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        this.dataSource = data;
        console.log("Proveedores cargados:", data);
        this.initMap(data); 
      },
      error: (err) => {
        console.error("Error al cargar la lista", err);
      }
    });
  }

  private initMap(proveedores: ProveedorDTO[]): void {
    if (this.map) {
      this.map.remove();
    }

    const latDefault = 19.8827757;
    const lngDefault = -97.3930378;
    this.map = L.map('map-all').setView([latDefault, lngDefault], 13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);
    const markers: any[] = [];

    proveedores.forEach(p => {
      if (p.latitud && p.longitud && p.latitud !== 0) {
        
        const marker = L.marker([p.latitud, p.longitud])
          .bindPopup(`
            <div style="text-align:center;">
              <strong>${p.nombre}</strong><br>
              <small>${p.direccion || 'Sin dirección'}</small>
            </div>
          `); 
        
        markers.push(marker);
      }
    });

    if (markers.length > 0) {
      this.markersGroup = L.featureGroup(markers).addTo(this.map);
      this.map.fitBounds(this.markersGroup.getBounds(), { padding: [50, 50] });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este proveedor?')) {
      this.proveedorService.deleteProveedor(id).subscribe({
        next: () => {
          this.cargarProveedores();
        },
        error: (err) => console.error(err)
      });
    }
  }
}