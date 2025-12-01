import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { LoteService } from '../../services/lote';
import { LoteDTO } from '../../models/loteDTO';

@Component({
  selector: 'app-list-lotes',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './list-lotes.html',
  styleUrls: ['./list-lotes.css']
})
export class ListLotes {

  private loteService = inject(LoteService);
  displayedColumns: string[] = ['imagen', 'proveedor', 'fecha', 'cantidad', 'calidad', 'acciones'];
  dataSource: LoteDTO[] = [];

  ngOnInit(): void {
    this.cargarLotes();
  }

  cargarLotes() {
    this.loteService.getLotes().subscribe({
      next: (data) => {
        this.dataSource = data;
        console.log("Lotes cargados:", data);
      },
      error: (err) => console.error(err)
    });
  }
}