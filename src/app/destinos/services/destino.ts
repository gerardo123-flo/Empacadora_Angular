import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DestinoDTO } from '../models/destinoDTO';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class DestinoService {
  private http = inject(HttpClient);
  private urlDestinos = environment.apiURL + "/Destinos"; 

  public getDestinos(): Observable<DestinoDTO[]> {
    return this.http.get<DestinoDTO[]>(this.urlDestinos);
  }

  public getDestino(id: number): Observable<DestinoDTO> {
    return this.http.get<DestinoDTO>(`${this.urlDestinos}/${id}`);
  }

  public postDestino(destino: DestinoDTO): Observable<any> {
    return this.http.post(this.urlDestinos, destino);
  }

  public putDestino(destino: DestinoDTO): Observable<any> {
    return this.http.put(`${this.urlDestinos}/${destino.idDestino}`, destino);
  }

  public deleteDestino(id: number): Observable<any> {
    return this.http.delete(`${this.urlDestinos}/${id}`);
  }
}