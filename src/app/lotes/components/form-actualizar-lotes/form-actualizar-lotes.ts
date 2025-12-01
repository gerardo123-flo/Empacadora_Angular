import { Component, inject, Input, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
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
import { LoteDTO } from '../../models/loteDTO';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-form-actualizar-lotes',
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
    RouterLink,
    MatIcon
],
  templateUrl: './form-actualizar-lotes.html',
  styleUrls: ['./form-actualizar-lotes.css']
})
export class FormActualizarLotes {
  @Input('id') idInput!: string;

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private loteService = inject(LoteService);
  private proveedorService = inject(ProveedorService);

  listaProveedores: ProveedorDTO[] = [];
  urlImagenActual: string | undefined = ''; 

  form = this.fb.group({
    idProveedor: [0, [Validators.required]],
    fecha: [new Date(), [Validators.required]], 
    cantidadKg: [0, [Validators.required]],
    calidad: ['', [Validators.required, Validators.maxLength(50)]]
  });

  ngOnInit(): void {
    const id = Number(this.idInput);
    this.proveedorService.getProveedores().subscribe(provs => {
      this.listaProveedores = provs;
    });

    if (id) {
      this.loteService.getLote(id).subscribe(lote => {
        this.urlImagenActual = lote.urlImagen;

        let fechaDate = new Date();
        if (lote.fecha) {
            const parts = lote.fecha.toString().split('-'); // [2025, 11, 17]
            fechaDate = new Date(+parts[0], +parts[1] - 1, +parts[2]); 
        }

        this.form.patchValue({
          idProveedor: lote.idProveedor,
          fecha: fechaDate,
          cantidadKg: lote.cantidadKg,
          calidad: lote.calidad
        });
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const f = new Date(this.form.value.fecha!);
    const fechaStr = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;

    const loteActualizado: LoteDTO = {
      idLote: Number(this.idInput),
      idProveedor: this.form.value.idProveedor!,
      fecha: fechaStr,
      cantidadKg: this.form.value.cantidadKg!,
      calidad: this.form.value.calidad!,
      urlImagen: this.urlImagenActual 
    };

    this.loteService.putLote(loteActualizado).subscribe({
      next: () => {
        alert('Lote actualizado correctamente');
        this.router.navigate(['/lotes']);
      },
      error: (err) => {
        console.error(err);
        alert('Error al actualizar el lote');
      }
    });
  }
}
