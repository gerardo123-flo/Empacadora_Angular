import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProveedorDTO } from '../models/proveedorDTO';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProveedorService {

  private http = inject(HttpClient);

  private urlProveedores = environment.apiURL + "/Proveedores";

  public getProveedores(): Observable<ProveedorDTO[]> {
    return this.http.get<ProveedorDTO[]>(this.urlProveedores);
  }

  public getProveedor(id: number): Observable<ProveedorDTO> {
    return this.http.get<ProveedorDTO>(`${this.urlProveedores}/${id}`);
  }

  public postProveedor(proveedor: ProveedorDTO): Observable<any> {
    return this.http.post(this.urlProveedores, proveedor);
  }

  public putProveedor(proveedor: ProveedorDTO): Observable<any> {
    return this.http.put(`${this.urlProveedores}/${proveedor.idProveedor}`, proveedor);
  }

  public deleteProveedor(id: number): Observable<any> {
    return this.http.delete(`${this.urlProveedores}/${id}`);
  }
}