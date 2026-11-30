export interface DatosPersona {
  nombre: string;
  telefono: string;
  email: string;
}


export abstract class Persona {
  protected constructor(
    readonly nombre: string,
    readonly telefono: string,
    readonly email: string,
  ) {}

 
  abstract get etiqueta(): string;

 
  get iniciales(): string {
    return this.nombre
      .split(' ')
      .filter((parte) => parte.length > 0)
      .slice(0, 2)
      .map((parte) => parte[0].toUpperCase())
      .join('');
  }
}
