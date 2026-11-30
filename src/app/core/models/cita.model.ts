
import { aFecha } from '../utils/fechas';

export type EstadoCita =
  | 'programada'
  | 'pendiente'
  | 'confirmada'
  | 'atendida'
  | 'cancelada';

export interface DatosCita {
  id: number;
  mascotaId: number;
  fecha: string;
  hora: string;
  motivo: string;
  estado: EstadoCita;
  diagnostico?: string;
  tratamiento?: string;
}

export interface Horario {
  hora: string;
  ocupada: boolean;
  pasada: boolean;
}

export class Cita {
  constructor(
    readonly id: number,
    readonly mascotaId: number,
    readonly fecha: string,
    readonly hora: string,
    readonly motivo: string,
    readonly estado: EstadoCita = 'pendiente',
    readonly diagnostico?: string,
    readonly tratamiento?: string,
  ) {}

  static desde(datos: DatosCita): Cita {
    return new Cita(
      datos.id,
      datos.mascotaId,
      datos.fecha,
      datos.hora,
      datos.motivo,
      datos.estado,
      datos.diagnostico,
      datos.tratamiento,
    );
  }

  get fechaHora(): Date {
    return aFecha(this.fecha, this.hora);
  }

  get estaPendiente(): boolean {
    return this.estado === 'pendiente';
  }

  get estaProgramada(): boolean {
    return this.estado === 'programada';
  }

  get estaConfirmada(): boolean {
    return this.estado === 'confirmada';
  }

  get estaAtendida(): boolean {
    return this.estado === 'atendida';
  }

  get estaCancelada(): boolean {
    return this.estado === 'cancelada';
  }

  get estaActiva(): boolean {
    return !this.estaAtendida && !this.estaCancelada;
  }

  horasFaltantes(ahora: number = Date.now()): number {
    return (this.fechaHora.getTime() - ahora) / 3_600_000;
  }

  esProxima(horasLimite = 24, ahora: number = Date.now()): boolean {
    if (!this.estaActiva) {
      return false;
    }

    const horas = this.horasFaltantes(ahora);
    return horas >= 0 && horas <= horasLimite;
  }

  
  cancelar(): Cita {
    return this.estaActiva
      ? this.conEstado('cancelada')
      : this;
  }

  atender(diagnostico: string, tratamiento: string): Cita {
    return this.estaActiva
      ? this.conEstado('atendida', diagnostico, tratamiento)
      : this;
  }

  cambiarEstado(estado: EstadoCita): Cita {
    if (!this.estaActiva) {
      return this;
    }

    return this.conEstado(estado);
  }

  private conEstado(
    estado: EstadoCita,
    diagnostico?: string,
    tratamiento?: string,
  ): Cita {
    return new Cita(
      this.id,
      this.mascotaId,
      this.fecha,
      this.hora,
      this.motivo,
      estado,
      diagnostico ?? this.diagnostico,
      tratamiento ?? this.tratamiento,
    );
  }
}
