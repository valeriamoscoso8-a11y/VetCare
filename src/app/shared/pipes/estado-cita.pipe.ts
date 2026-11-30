
import { Pipe, PipeTransform } from '@angular/core';
import { EstadoCita } from '../../core/models/cita.model';

export type SalidaEstado = 'texto' | 'clase' | 'icono';

@Pipe({
  name: 'estadoCita',
  standalone: false
})
export class EstadoCitaPipe implements PipeTransform {

  private readonly etiquetas: Record<EstadoCita, string> = {
    programada: 'Programada',
    pendiente: 'Pendiente',
    confirmada: 'Confirmada',
    atendida: 'Atendida',
    cancelada: 'Cancelada'
  };

  private readonly clases: Record<EstadoCita, string> = {
    programada: 'estado-programada',
    pendiente: 'estado-pendiente',
    confirmada: 'estado-confirmada',
    atendida: 'estado-atendida',
    cancelada: 'estado-cancelada'
  };

  private readonly iconos: Record<EstadoCita, string> = {
    programada: 'event',
    pendiente: 'schedule',
    confirmada: 'event_available',
    atendida: 'check_circle',
    cancelada: 'cancel'
  };

  transform(
    estado: EstadoCita,
    salida: SalidaEstado = 'texto'
  ): string {
    switch (salida) {
      case 'clase':
        return this.clases[estado];

      case 'icono':
        return this.iconos[estado];

      default:
        return this.etiquetas[estado];
    }
  }
}
