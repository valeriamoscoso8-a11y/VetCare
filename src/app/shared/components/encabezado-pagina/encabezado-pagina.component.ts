import { Component, Input } from '@angular/core';

/**
 * Título de página reutilizable. Lo que se escriba dentro de la etiqueta
 * aparece a la derecha (por ejemplo, un botón de acción):
 *
 *  <app-encabezado-pagina titulo="Mascotas" icono="pets">
 *    <a mat-flat-button>Nueva</a>
 *  </app-encabezado-pagina>
 */
@Component({
  selector: 'app-encabezado-pagina',
  standalone: false,
  template: `
    <header class="encabezado">
      <div class="titulos">
        <span class="icono-caja" *ngIf="icono" aria-hidden="true">
          <img *ngIf="imagenEncabezado" [src]="imagenEncabezado" [alt]="titulo" />
          <mat-icon *ngIf="!imagenEncabezado">{{ icono }}</mat-icon>
        </span>
        <div>
          <h1>{{ titulo }}</h1>
          <p *ngIf="subtitulo">{{ subtitulo }}</p>
        </div>
      </div>
      <div class="acciones"><ng-content></ng-content></div>
    </header>
  `,
  styles: [
    `
      .encabezado {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        
        margin-bottom: 26px;
        padding: clamp(20px, 4vw, 38px);
        border: 1px solid #cce5de;
        border-radius: 24px;
        background: radial-gradient(ellipse at 100% 0%, #c5ebdd, transparent 55%),
          linear-gradient(120deg, #e0f3ef, #f9fffd);
        box-shadow: 0 12px 30px rgba(25,79,67,.10);
      }
      .encabezado::after {
        content: "";
        position: absolute;
        z-index: -1;
        right: 8%;
        bottom: -75px;
        width: 190px;
        height: 190px;
        border-radius: 50%;
        background: rgba(255,255,255,.34);
      }
      .titulos {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .icono-caja {
        display: grid;
        place-items: center;
        flex: 0 0 76px;
        width: 76px;
        height: 76px;
        padding: 5px;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,.92);
        border-radius: 21px;
        background: linear-gradient(145deg,#fff,#e5f8ef);
        color: var(--verde);
        box-shadow: 0 9px 22px rgba(13,111,77,.14);
      }
      .icono-caja img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 16px;
      }
      .icono-caja mat-icon { width: 34px; height: 34px; font-size: 34px; }
      h1 {
        margin: 0;
        color: #153f32;
        font-size: clamp(1.45rem, 3vw, 2.25rem);
        font-weight: 700;
        letter-spacing: -0.035em;
        line-height: 1.2;
      }
      p {
        margin: 2px 0 0;
        color: var(--texto-suave);
        font-size: 0.9rem;
      }
      .acciones {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
    `,
  ],
})
export class EncabezadoPaginaComponent {
  @Input({ required: true }) titulo!: string;
  @Input() subtitulo = '';
  @Input() icono = '';

  get imagenEncabezado(): string | null {
    if (this.icono === 'event') return 'assets/vetcare-calendario-real.jpg';
    if (this.icono === 'medical_information' || this.icono === 'history') {
      return 'assets/vetcare-historial-real.jpg';
    }
    return null;
  }
}
