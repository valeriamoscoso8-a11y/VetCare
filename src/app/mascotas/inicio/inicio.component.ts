import { Component, inject } from '@angular/core';
import { combineLatest, map } from 'rxjs';

import { CitaService } from '../../core/services/cita.service';
import { MascotaService } from '../../core/services/mascota.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss'],
  standalone: false,
})
export class InicioComponent {
  private readonly mascotas = inject(MascotaService);
  private readonly citas = inject(CitaService);

  readonly resumen$ = combineLatest([this.mascotas.items$, this.citas.items$]).pipe(
    map(([mascotas, citas]) => ({
      mascotas: mascotas.length,
      citasPendientes: citas.filter((cita) => cita.estaPendiente).length,
      atenciones: citas.filter((cita) => cita.estaAtendida).length,
    })),
  );
}
