import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { LoteService } from '../../services/lote';

@Component({
  selector: 'app-form-eliminar-lotes',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    RouterLink
  ],
  templateUrl: './form-eliminar-lotes.html',
  styleUrls: ['./form-eliminar-lotes.css']
})
export class FormEliminarLotes {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private loteService = inject(LoteService);

  urlImagen: string | undefined = '';

  form = this.fb.group({
    idLote: [''],
    proveedor: [''],
    fecha: [''],
    cantidad: [''],
    calidad: ['']
  });

  ngOnInit(): void {
    const urlSegments = this.router.url.split('/');
    const id = urlSegments[urlSegments.length - 1];

    if (id) {
      this.cargarDatos(+id);
    }
  }

  cargarDatos(id: number) {
    this.loteService.getLote(id).subscribe(data => {
      this.urlImagen = data.urlImagen;

      this.form.patchValue({
        idLote: data.idLote.toString(),
        proveedor: data.nombreProveedor, 
        fecha: data.fecha,
        cantidad: data.cantidadKg?.toString() + ' Kg',
        calidad: data.calidad
      });
    });
  }

  onSubmit(): void {
    const id = this.form.get('idLote')?.value;

    if (id) {
      this.loteService.deleteLote(+id).subscribe({
        next: () => {
          alert('Lote eliminado correctamente');
          this.router.navigate(['/lotes']);
        },
        error: (err) => {
          console.error(err);
          alert('Error al eliminar el lote');
        }
      });
    }
  }
}