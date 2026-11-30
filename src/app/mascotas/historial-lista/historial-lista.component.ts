import { Component, inject } from '@angular/core';
import { MascotaService } from '../../core/services/mascota.service';

@Component({
  selector: 'app-historial-lista',
  templateUrl: './historial-lista.component.html',
  styleUrls: ['./historial-lista.component.scss'],
  standalone: false,
})
export class HistorialListaComponent {
  readonly mascotas$ = inject(MascotaService).items$;
}
