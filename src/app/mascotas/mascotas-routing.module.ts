import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HistorialComponent } from './historial/historial.component';
import { HistorialListaComponent } from './historial-lista/historial-lista.component';
import { InicioComponent } from './inicio/inicio.component';
import { MascotaFormComponent } from './mascota-form/mascota-form.component';
import { MascotaListComponent } from './mascota-list/mascota-list.component';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },
  { path: 'inicio', component: InicioComponent },
  { path: 'listado', component: MascotaListComponent },
  { path: 'historial', component: HistorialListaComponent },
  { path: 'nueva', component: MascotaFormComponent },
  { path: ':id/editar', component: MascotaFormComponent },
  { path: ':id/historial', component: HistorialComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MascotasRoutingModule {}
