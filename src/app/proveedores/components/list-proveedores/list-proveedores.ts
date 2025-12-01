import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

// --- IMPORTS DE ANGULAR MATERIAL ---
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

// --- IMPORTS DEL PROYECTO ---
import { ProveedorService } from '../../services/proveedor';
import { ProveedorDTO } from '../../models/proveedorDTO';

// Declaramos la variable global de Leaflet
declare const L: any;

@Component({
  selector: 'app-list-proveedores',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule, // Para la tabla
    MatButtonModule, // Para los botones
    MatIconModule,   // Para los iconos (edit, delete, add)
    MatCardModule    // Para las tarjetas
  ],
  templateUrl: './list-proveedores.html',
  styleUrls: ['./list-proveedores.css']
})
export class ListProveedores implements OnInit {

  // Inyección de dependencias
  private proveedorService = inject(ProveedorService);

  // Columnas que se mostrarán en la tabla (deben coincidir con el HTML)
  displayedColumns: string[] = ['nombre', 'direccion', 'telefono', 'acciones'];
  
  // Fuente de datos para la tabla
  dataSource: ProveedorDTO[] = [];

  // Variables para el control del mapa
  private map: any;
  private markersGroup: any; // Grupo para manejar múltiples marcadores

  ngOnInit(): void {
    this.cargarProveedores();
  }

  // Carga datos del API
  cargarProveedores() {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        this.dataSource = data;
        console.log("Proveedores cargados:", data);
        
        // Inicializamos o actualizamos el mapa con los nuevos datos
        this.initMap(data); 
      },
      error: (err) => {
        console.error("Error al cargar la lista", err);
      }
    });
  }

  // Configuración del Mapa
  private initMap(proveedores: ProveedorDTO[]): void {
    
    // Si el mapa ya existe (por ejemplo al recargar), lo limpiamos para evitar errores
    if (this.map) {
      this.map.remove();
    }

    // Configuración base (Centro inicial)
    const latDefault = 19.8827757;
    const lngDefault = -97.3930378;

    // Creamos el mapa apuntando al ID 'map-all'
    this.map = L.map('map-all').setView([latDefault, lngDefault], 13);

    // Capa visual (OpenStreetMap)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(this.map);

    // Arreglo temporal para guardar los marcadores
    const markers: any[] = [];

    // Recorremos cada proveedor para poner su pin
    proveedores.forEach(p => {
      // Solo agregamos marcador si tiene coordenadas válidas
      if (p.latitud && p.longitud && p.latitud !== 0) {
        
        const marker = L.marker([p.latitud, p.longitud])
          .bindPopup(`
            <div style="text-align:center;">
              <strong>${p.nombre}</strong><br>
              <small>${p.direccion || 'Sin dirección'}</small>
            </div>
          `); // Popup HTML personalizado
        
        markers.push(marker);
      }
    });

    // Si hay marcadores, los agrupamos y ajustamos la cámara
    if (markers.length > 0) {
      this.markersGroup = L.featureGroup(markers).addTo(this.map);
      
      // fitBounds hace zoom automático para que todos los puntos sean visibles
      this.map.fitBounds(this.markersGroup.getBounds(), { padding: [50, 50] });
    }
  }

  // Función para eliminar
  eliminar(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este proveedor?')) {
      this.proveedorService.deleteProveedor(id).subscribe({
        next: () => {
          // Recargamos todo para actualizar tabla y mapa
          this.cargarProveedores();
        },
        error: (err) => console.error(err)
      });
    }
  }
}