import { Routes } from '@angular/router';
import { FormAgregarProveedores } from './proveedores/components/form-agregar-proveedores/form-agregar-proveedores';
import { ListProveedores } from './proveedores/components/list-proveedores/list-proveedores';
import { FormActualizarProveedores } from './proveedores/components/form-actualizar-proveedores/form-actualizar-proveedores';
import { FormEliminarProveedores } from './proveedores/components/form-eliminar-proveedores/form-eliminar-proveedores';

import { FormActualizarDestinos } from './destinos/components/form-actualizar-destinos/form-actualizar-destinos';
import { FormEliminarDestinos } from './destinos/components/form-eliminar-destinos/form-eliminar-destinos';
import { FormAgregarDestinos } from './destinos/components/form-agregar-destinos/form-agregar-destinos';
import { ListDestinos } from './destinos/components/list-destinos/list-destinos';

export const routes: Routes = [
    //proveedores
    {path: 'proveedores', component : ListProveedores},
    {path: 'proveedores/agregar', component : FormAgregarProveedores},
    {path: 'proveedores/editar/:id', component: FormActualizarProveedores},
    {path: 'proveedores/eliminar/:id', component: FormEliminarProveedores },
    //destinos
    {path: 'destinos', component: ListDestinos},
    {path: 'destinos/agregar', component: FormAgregarDestinos},
    {path: 'destinos/editar/:id', component: FormActualizarDestinos},
    {path: 'destinos/eliminar/:id', component: FormEliminarDestinos},
];
