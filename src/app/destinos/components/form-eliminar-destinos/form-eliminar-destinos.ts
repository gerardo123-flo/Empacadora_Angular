import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { DestinoService } from '../../services/destino';

@Component({
  selector: 'app-form-eliminar-destinos',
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
  templateUrl: './form-eliminar-destinos.html',
  styleUrls: ['./form-eliminar-destinos.css']
})
export class FormEliminarDestinos {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private destinoService = inject(DestinoService);

  form = this.fb.group({
    idDestino: [''], 
    nombre: ['']     
  });

  ngOnInit(): void {
    const urlSegments = this.router.url.split('/');
    const id = urlSegments[urlSegments.length - 1]; 

    if(id) {
       this.cargarDatos(+id);
    }
  }

  cargarDatos(id: number) {
    this.destinoService.getDestino(id).subscribe(data => {
      this.form.patchValue({
        idDestino: data.idDestino.toString(),
        nombre: data.nombre
      });
    });
  }

  onSubmit(): void {
    const id = this.form.get('idDestino')?.value!;
    
    this.destinoService.deleteDestino(+id).subscribe({
      next: () => {
        alert("Destino eliminado correctamente");
        this.router.navigate(['/destinos']);
      },
      error: (err) => {
        console.error(err);
        alert("Error al eliminar");
      }
    });
  }
}
