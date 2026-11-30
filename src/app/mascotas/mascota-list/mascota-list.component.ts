import { Component, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';

import { CitaService } from '../../core/services/cita.service';
import { MascotaService } from '../../core/services/mascota.service';

@Component({
  selector: 'app-mascota-list',
  templateUrl: './mascota-list.component.html',
  styleUrls: ['./mascota-list.component.scss'],
  standalone: false,
})
export class MascotaListComponent {
  private readonly mascotaService = inject(MascotaService);
  private readonly citaService = inject(CitaService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  readonly busqueda = new FormControl('', { nonNullable: true });
  readonly especie = new FormControl('todas', { nonNullable: true });

  /** Mascotas que coinciden con lo escrito en el buscador. */
  readonly mascotas$ = combineLatest([
    this.mascotaService.items$,
    this.busqueda.valueChanges.pipe(startWith('')),
    this.especie.valueChanges.pipe(startWith('todas')),
  ]).pipe(
    map(([mascotas, texto, especie]) => {
      const t = texto.trim().toLowerCase();
      return mascotas.filter((m) => {
        const coincideTexto = !t || [m.nombre, m.dueno.nombre, m.dueno.dni, m.raza].some((valor) => valor.toLowerCase().includes(t));
        const coincideEspecie = especie === 'todas' || m.especie === especie;
        return coincideTexto && coincideEspecie;
      });
    }),
  );

  readonly proximas$ = combineLatest([this.citaService.items$, this.mascotaService.items$]).pipe(
    map(([citas, mascotas]) => citas
      .filter((c) => c.estaPendiente)
      .sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora))
      .slice(0, 4)
      .map((cita) => ({ cita, mascota: mascotas.find((m) => m.id === cita.mascotaId) }))),
  );

  /** Fotografía ilustrativa según especie y raza, salvo que la mascota tenga una foto propia. */
  fotoReferencial(especie: string, raza = ''): string {
    const detalle = raza.toLowerCase();

    if (especie === 'perro') {
      return detalle.includes('beagle')
        ? 'assets/mascota-perro-beagle.webp'
        : 'assets/mascota-perro-golden.webp';
    }
    if (especie === 'gato') {
      return detalle.includes('naranja') || detalle.includes('orange')
        ? 'assets/mascota-gato-naranja.webp'
        : 'assets/mascota-gato-gris.webp';
    }
    if (especie === 'ave') {
      return detalle.includes('azul') || detalle.includes('blue')
        ? 'assets/mascota-ave-azul.webp'
        : 'assets/mascota-ave-verde.webp';
    }
    if (especie === 'conejo') {
      return detalle.includes('blanco') || detalle.includes('white')
        ? 'assets/mascota-conejo-blanco.webp'
        : 'assets/mascota-conejo-beige.webp';
    }
    return '';
  }

  eliminar(id: number, nombre: string): void {
    if (!confirm(`¿Eliminar a ${nombre} y sus citas asociadas? Esta acción no se puede deshacer.`)) return;
    this.citaService.eliminarDeMascota(id);
    this.mascotaService.eliminarMascota(id);
    this.snackBar.open(`${nombre} fue eliminado del registro.`, 'Entendido', { duration: 4000 });
  }

  editar(id: number): void { this.router.navigate(['/mascotas', id, 'editar']); }

  fechaLegible(fecha: string): string {
    if (!fecha) return 'Sin fecha';
    const [anio, mes, dia] = fecha.split('-');
    return `${dia}/${mes}/${anio}`;
  }

  diaCita(fecha: string): string { return fecha ? fecha.split('-')[2] : '--'; }
  mesCita(fecha: string): string {
    const numero = Number(fecha?.split('-')[1]);
    return ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][numero - 1] ?? '';
  }

  /** Números del resumen superior. */
  readonly resumen$ = combineLatest([this.mascotaService.items$, this.citaService.items$]).pipe(
    map(([mascotas, citas]) => ({
      mascotas: mascotas.length,
      pendientes: citas.filter((c) => c.estaPendiente).length,
      proximas: citas.filter((c) => c.esProxima(24)).length,
      atendidas: citas.filter((c) => c.estaAtendida).length,
    })),
  );
}
