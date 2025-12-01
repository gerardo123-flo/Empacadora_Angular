export interface LoteDTO {
    idLote: number;
    idProveedor: number;
    nombreProveedor?: string; 
    fecha?: string;           
    cantidadKg?: number;
    calidad?: string;
    urlImagen?: string;
}
