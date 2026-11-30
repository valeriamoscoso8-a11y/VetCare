import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

import { DatosMascota, ESPECIES, Especie } from '../../core/models/mascota.model';
import { MascotaService } from '../../core/services/mascota.service';
import { hoyISO } from '../../core/utils/fechas';
import { fechaNoFutura } from '../../shared/validators/fechas.validator';

@Component({
  selector: 'app-mascota-form',
  templateUrl: './mascota-form.component.html',
  styleUrls: ['./mascota-form.component.scss'],
  standalone: false,
})
export class MascotaFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly mascotaService = inject(MascotaService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly snackBar = inject(MatSnackBar);

  readonly especies = ESPECIES;
  readonly hoy = hoyISO();
  readonly mascotaId = Number(this.route.snapshot.paramMap.get('id')) || null;
  readonly editando = this.mascotaId !== null;
  fotoActual = '';
  nombreArchivo = 'Ninguna fotografía seleccionada';

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    especie: new FormControl<Especie>('perro', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    raza: ['', Validators.required],
    fechaNacimiento: ['', [Validators.required, fechaNoFutura]],
    dueno: this.fb.nonNullable.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      telefono: ['', [Validators.required, Validators.pattern(/^9\d{8}$/)]],
      email: ['', [Validators.required, Validators.email]],
    }),
    vacunas: [''],
    proximaRevision: [''],
  });

  constructor() {
    if (this.mascotaId !== null) {
      const mascota = this.mascotaService.obtener(this.mascotaId);
      if (mascota) {
        this.form.patchValue({
          nombre: mascota.nombre, especie: mascota.especie, raza: mascota.raza,
          fechaNacimiento: mascota.fechaNacimiento, dueno: {
            nombre: mascota.dueno.nombre, dni: mascota.dueno.dni,
            telefono: mascota.dueno.telefono, email: mascota.dueno.email,
          }, vacunas: mascota.vacunas, proximaRevision: mascota.proximaRevision,
        });
        this.fotoActual = mascota.foto ?? '';
      } else {
        this.router.navigate(['/mascotas/listado']);
      }
    }
  }

  seleccionarFoto(event: Event): void {
    const archivo = (event.target as HTMLInputElement).files?.[0];
    if (!archivo) return;
    if (!archivo.type.startsWith('image/')) {
      this.snackBar.open('Selecciona un archivo de imagen válido.', 'OK', { duration: 3500 });
      return;
    }
    const lector = new FileReader();
    lector.onload = () => {
      const imagen = new Image();
      imagen.onload = () => {
        const max = 520;
        const escala = Math.min(1, max / Math.max(imagen.width, imagen.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(imagen.width * escala);
        canvas.height = Math.round(imagen.height * escala);
        const contexto = canvas.getContext('2d');
        if (!contexto) return;
        contexto.drawImage(imagen, 0, 0, canvas.width, canvas.height);
        this.fotoActual = canvas.toDataURL('image/jpeg', 0.76);
        this.nombreArchivo = archivo.name;
      };
      imagen.src = String(lector.result);
    };
    lector.readAsDataURL(archivo);
  }

  quitarFoto(): void { this.fotoActual = ''; this.nombreArchivo = 'Ninguna fotografía seleccionada'; }

  /** Devuelve true si el campo de esa ruta tiene ese error (por ejemplo 'dueno.dni', 'pattern'). */
  tieneError(ruta: string, codigo: string): boolean {
    return !!this.form.get(ruta)?.hasError(codigo);
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.snackBar.open('Revisa los campos marcados en rojo.', 'Entendido', { duration: 4000 });
      return;
    }

    const datos = { ...this.form.getRawValue(), foto: this.fotoActual };
    if (this.mascotaId !== null) {
      const existente = this.mascotaService.obtener(this.mascotaId);
      if (!existente) return;
      const actualizado: DatosMascota = { ...datos, id: this.mascotaId };
      this.mascotaService.actualizarDatos(actualizado);
      this.snackBar.open(`${actualizado.nombre} fue actualizado correctamente.`, 'OK', { duration: 4000 });
    } else {
      const mascota = this.mascotaService.registrar(datos);
      this.snackBar.open(`${mascota.nombre} fue registrada correctamente.`, 'OK', { duration: 4000 });
    }
    this.router.navigate(['/mascotas/listado']);
  }
}
