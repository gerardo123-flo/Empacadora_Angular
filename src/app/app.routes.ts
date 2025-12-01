import { Routes } from '@angular/router';
import { FormAgregarProveedores } from './proveedores/components/form-agregar-proveedores/form-agregar-proveedores';
import { ListProveedores } from './proveedores/components/list-proveedores/list-proveedores';
import { FormActualizarProveedores } from './proveedores/components/form-actualizar-proveedores/form-actualizar-proveedores';
import { FormEliminarProveedores } from './proveedores/components/form-eliminar-proveedores/form-eliminar-proveedores';

export const routes: Routes = [
    {path: 'proveedores', component : ListProveedores},
    {path: 'proveedores/agregar', component : FormAgregarProveedores},
    {path: 'proveedores/editar/:id', component: FormActualizarProveedores},
    { path: 'proveedores/eliminar/:id', component: FormEliminarProveedores },
];
