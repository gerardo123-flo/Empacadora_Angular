import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { LoteService } from '../../services/lote';
import { ProveedorService } from '../../../proveedores/services/proveedor';
import { ProveedorDTO } from '../../../proveedores/models/proveedorDTO';

@Component({
  selector: 'app-form-agregar-lotes',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatCardModule,
    MatSelectModule,
    MatOptionModule,
    MatDatepickerModule,
    MatNativeDateModule,
    RouterLink
  ],
  templateUrl: './form-agregar-lotes.html',
  styleUrls: ['./form-agregar-lotes.css']
})
export class FormAgregarLotes {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private loteService = inject(LoteService);
  private proveedorService = inject(ProveedorService);

  listaProveedores: ProveedorDTO[] = [];
  archivoSeleccionado: File | null = null;

  form = this.fb.group({
    idProveedor: ['', [Validators.required]],
    fecha: [new Date(), [Validators.required]],
    cantidadKg: ['', [Validators.required]],
    calidad: ['', [Validators.required, Validators.maxLength(50)]] 
  });

  ngOnInit(): void {
    this.proveedorService.getProveedores().subscribe(data => {
      this.listaProveedores = data;
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.archivoSeleccionado = file;
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    
    formData.append('IdProveedor', this.form.value.idProveedor!);
    formData.append('CantidadKg', this.form.value.cantidadKg!.toString());
    formData.append('Calidad', this.form.value.calidad!);

    const fechaObj = new Date(this.form.value.fecha!);
    const fechaStr = fechaObj.toISOString().split('T')[0];
    formData.append('Fecha', fechaStr);

    if (this.archivoSeleccionado) {
      formData.append('Imagen', this.archivoSeleccionado);
    }

    this.loteService.postLote(formData).subscribe({
      next: () => {
        alert('Lote guardado correctamente');
        this.router.navigate(['/lotes']);
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        alert('Ocurrió un error al guardar el lote.');
      }
    });
  }
}