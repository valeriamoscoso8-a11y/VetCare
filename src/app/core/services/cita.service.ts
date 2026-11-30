
import { Injectable } from '@angular/core';

import { HORAS_ATENCION } from '../config/horario';
import { citasSemilla } from '../data/semilla';
import {
  Cita,
  DatosCita,
  EstadoCita,
  Horario,
} from '../models/cita.model';
import { horaActual, hoyISO } from '../utils/fechas';
import { Repositorio } from './repositorio';

export interface DatosNuevaCita {
  mascotaId: number;
  fecha: string;
  hora: string;
  motivo: string;
}

@Injectable({ providedIn: 'root' })
export class CitaService extends Repositorio<Cita> {

  constructor() {
    super(
      'vet_citas',
      citasSemilla().map((datos) => Cita.desde(datos)),
      (crudo) => Cita.desde(crudo as DatosCita),
    );
  }

  estaOcupado(fecha: string, hora: string): boolean {
    return this.listar().some(
      (c) =>
        c.fecha === fecha &&
        c.hora === hora &&
        c.estado !== 'cancelada',
    );
  }

  agendar(datos: DatosNuevaCita): Cita {
    if (this.estaOcupado(datos.fecha, datos.hora)) {
      throw new Error('Ese horario ya fue reservado. Elige otro.');
    }

    return this.guardar(
      (id) =>
        new Cita(
          id,
          datos.mascotaId,
          datos.fecha,
          datos.hora,
          datos.motivo,
          'programada',
        ),
    );
  }

  cambiarEstado(id: number, estado: EstadoCita): void {
    const cita = this.obtener(id);

    if (!cita) {
      throw new Error('No se encontró la cita seleccionada.');
    }

    if (cita.estaAtendida || cita.estaCancelada) {
      throw new Error(
        'Esta cita ya fue finalizada y no puede modificarse.',
      );
    }

    if (estado === 'atendida') {
      throw new Error(
        'Para marcar una cita como atendida debes registrar su diagnóstico y tratamiento.',
      );
    }

    this.actualizar(cita.cambiarEstado(estado));
  }

  confirmar(id: number): void {
    this.cambiarEstado(id, 'confirmada');
  }

  cancelar(id: number): void {
    const cita = this.obtener(id);

    if (!cita) {
      throw new Error('No se encontró la cita.');
    }

    if (cita.estaAtendida || cita.estaCancelada) {
      throw new Error('Esta cita ya fue finalizada.');
    }

    this.actualizar(cita.cancelar());
  }

  registrarAtencion(
    id: number,
    diagnostico: string,
    tratamiento: string,
  ): void {
    const cita = this.obtener(id);

    if (!cita) {
      throw new Error('No se encontró la cita.');
    }

    if (!cita.estaActiva) {
      throw new Error(
        'Esta cita ya fue atendida o cancelada.',
      );
    }

    if (!diagnostico.trim() || !tratamiento.trim()) {
      throw new Error(
        'Debes ingresar el diagnóstico y tratamiento.',
      );
    }

    this.actualizar(
      cita.atender(diagnostico.trim(), tratamiento.trim()),
    );
  }

  eliminarDeMascota(mascotaId: number): void {
    for (const cita of this.listar().filter(
      (item) => item.mascotaId === mascotaId,
    )) {
      this.eliminar(cita.id);
    }
  }

  citasDeMascota(
    mascotaId: number,
    citas: Cita[] = this.listar(),
  ): Cita[] {
    return citas
      .filter((c) => c.mascotaId === mascotaId)
      .sort((a, b) =>
        (b.fecha + b.hora).localeCompare(a.fecha + a.hora),
      );
  }

  citasPorEstado(estado: EstadoCita): Cita[] {
    return this.listar()
      .filter((c) => c.estado === estado)
      .sort((a, b) =>
        (a.fecha + a.hora).localeCompare(b.fecha + b.hora),
      );
  }

  construirHorarios(
    fecha: string,
    citas: Cita[],
  ): Horario[] {
    if (!fecha) {
      return [];
    }

    const hoy = hoyISO();
    const ahora = horaActual();

    return HORAS_ATENCION.map((hora) => ({
      hora,
      ocupada: citas.some(
        (c) =>
          c.fecha === fecha &&
          c.hora === hora &&
          c.estado !== 'cancelada',
      ),
      pasada:
        fecha < hoy ||
        (fecha === hoy && hora <= ahora),
    }));
  }
}
