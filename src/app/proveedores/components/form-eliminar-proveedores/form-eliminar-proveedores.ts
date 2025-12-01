import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

// Angular Material
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { ProveedorService } from '../../services/proveedor';

@Component({
  selector: 'app-form-eliminar-proveedores',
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
  templateUrl: './form-eliminar-proveedores.html',
  styleUrls: ['./form-eliminar-proveedores.css']
})
export class FormEliminarProveedores implements OnInit {

  private formbuilder = inject(FormBuilder);
  private router = inject(Router);
  private proveedorService = inject(ProveedorService);

  // Definimos el formulario con los campos que queremos mostrar antes de borrar
  form = this.formbuilder.group({
    idProveedor: ['', [Validators.required]],
    nombre: [''] 
  });

  ngOnInit(): void {
    // 1. TU LÓGICA: Obtener ID parseando la URL manualmente
    const urlSegments = this.router.url.split('/');
    const id = urlSegments[urlSegments.length - 1]; 

    if(id) {
       this.cargarDatos(+id); // Convertimos a número y cargamos
    }
  }

  cargarDatos(id: number) {
    this.proveedorService.getProveedor(id).subscribe(data => {
      // Llenamos el formulario solo para que el usuario vea qué va a borrar
      this.form.patchValue({
        idProveedor: data.idProveedor.toString(),
        nombre: data.nombre
      });
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const id = this.form.get('idProveedor')?.value!;

    // Llamamos al servicio para eliminar
    this.proveedorService.deleteProveedor(+id).subscribe({
      next: () => {
        alert("Proveedor eliminado correctamente");
        this.router.navigate(['/proveedores']);
      },
      error: (err) => {
        console.error(err);
        alert("Error al eliminar el proveedor");
      }
    });
  }
}