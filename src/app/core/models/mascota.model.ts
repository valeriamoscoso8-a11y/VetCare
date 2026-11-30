import { DatosDueno, Dueno } from './dueno.model';

export type Especie = 'perro' | 'gato' | 'ave' | 'conejo' | 'otro';

export const ESPECIES: readonly Especie[] = ['perro', 'gato', 'ave', 'conejo', 'otro'];

export interface DatosMascota {
  id: number;
  nombre: string;
  especie: Especie;
  raza: string;
  fechaNacimiento: string; 
  dueno: DatosDueno;
  foto?: string;
  vacunas?: string;
  proximaRevision?: string;
}

export type DatosNuevaMascota = Omit<DatosMascota, 'id'>;

export class Mascota {
  constructor(
    readonly id: number,
    readonly nombre: string,
    readonly especie: Especie,
    readonly raza: string,
    readonly fechaNacimiento: string,
    readonly dueno: Dueno,
    readonly foto?: string,
    readonly vacunas = '',
    readonly proximaRevision = '',
  ) {}

  
  get descripcion(): string {
    const especie = this.especie.charAt(0).toUpperCase() + this.especie.slice(1);
    return `${especie} · ${this.raza}`;
  }

  static desde(datos: DatosMascota): Mascota {
    return new Mascota(
      datos.id,
      datos.nombre,
      datos.especie,
      datos.raza,
      datos.fechaNacimiento,
      Dueno.desde(datos.dueno),
      datos.foto,
      datos.vacunas ?? '',
      datos.proximaRevision ?? '',
    );
  }
}
