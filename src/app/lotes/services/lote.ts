import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoteDTO } from '../models/loteDTO';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class LoteService {

  private http = inject(HttpClient);
  private urlLotes = environment.apiURL + "/Lotes";

  public getLotes(): Observable<LoteDTO[]> {
    return this.http.get<LoteDTO[]>(this.urlLotes);
  }

  public getLote(id: number): Observable<LoteDTO> {
    return this.http.get<LoteDTO>(`${this.urlLotes}/${id}`);
  }

  public postLote(formData: FormData): Observable<any> {
    return this.http.post(this.urlLotes, formData);
  }

  public putLote(lote: LoteDTO): Observable<any> {
    return this.http.put(`${this.urlLotes}/${lote.idLote}`, lote);
  }

  public deleteLote(id: number): Observable<any> {
    return this.http.delete(`${this.urlLotes}/${id}`);
  }
}