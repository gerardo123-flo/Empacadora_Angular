import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { DestinoService } from '../../services/destino';
import { DestinoDTO } from '../../models/destinoDTO';

declare const L: any;

@Component({
  selector: 'app-list-destinos',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './list-destinos.html',
  styleUrls: ['./list-destinos.css']
})
export class ListDestinos {
  private destinoService = inject(DestinoService);
  displayedColumns: string[] = ['nombre', 'direccion', 'acciones'];
  dataSource: DestinoDTO[] = [];

  private map: any;
  private markersGroup: any;

  ngOnInit(): void {
    this.cargarDestinos();
  }

  cargarDestinos() {
    this.destinoService.getDestinos().subscribe({
      next: (data) => {
        this.dataSource = data;
        this.initMap(data); 
      },
      error: (err) => console.error(err)
    });
  }

  private initMap(destinos: DestinoDTO[]): void {
    if (this.map) {
      this.map.remove();
    }

    const latDefault = 19.8827757;
    const lngDefault = -97.3930378;

    this.map = L.map('map-all-destinos').setView([latDefault, lngDefault], 13);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);

    const markers: any[] = [];

    destinos.forEach(d => {
      if (d.latitud && d.longitud && d.latitud !== 0) {
        
        const marker = L.marker([d.latitud, d.longitud])
          .bindPopup(`<b>${d.nombre}</b><br>${d.direccion || ''}`);
        
        markers.push(marker);
      }
    });

    if (markers.length > 0) {
      this.markersGroup = L.featureGroup(markers).addTo(this.map);
      this.map.fitBounds(this.markersGroup.getBounds(), { padding: [50, 50] });
    }
  }

  eliminar(id: number) {
    // Redirigimos al formulario de eliminar en lugar de borrar directo (según tu lógica)
    // Aunque aquí podríamos dejar el routerLink en el HTML directamente
  }
}