
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tarjeta-dato',
  standalone: false,
  template: `
    <div
      class="dato"
      [ngClass]="{
        mascotas: icono === 'pets',
        citas: icono === 'event',
        pendientes: icono === 'notifications_active',
        atenciones: icono === 'medical_services'
      }"
    >
      <span class="icono" aria-hidden="true">

        <img
          *ngIf="imagen"
          [src]="imagen"
          [alt]="etiqueta"
          class="imagen-icono"
        />

        <mat-icon *ngIf="!imagen">{{ icono }}</mat-icon>

      </span>

      <div class="contenido">
        <strong>{{ valor }}</strong>
        <span class="etiqueta">{{ etiqueta }}</span>
      </div>

      <div class="decoracion"></div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
      }

      .dato {
        position: relative;
        display: flex;
        align-items: center;
        gap: 18px;
        min-height: 112px;
        height: 100%;
        padding: 20px;
        border: 1px solid transparent;
        border-radius: 22px;
        overflow: hidden;
        box-sizing: border-box;
        transition: all .3s ease;
      }

      .dato:hover {
        transform: translateY(-5px);
        box-shadow: 0 12px 25px rgba(30, 70, 55, .13);
      }

      /* MASCOTAS */
      .dato.mascotas {
        background: linear-gradient(135deg, #d9f5e8, #effcf5);
        border-color: #b6e8d0;
        --color-principal: #087c53;
        --color-fondo-icono: #c5edda;
      }

      /* CITAS */
      .dato.citas {
        background: linear-gradient(135deg, #dceaff, #f1f6ff);
        border-color: #bfd5ff;
        --color-principal: #3567c7;
        --color-fondo-icono: #cbdcff;
      }

      /* PRÓXIMAS 24 HORAS */
      .dato.pendientes {
        background: linear-gradient(135deg, #fff0d2, #fff9ed);
        border-color: #ffdda0;
        --color-principal: #a66a00;
        --color-fondo-icono: #ffe5b0;
      }

      /* ATENCIONES */
      .dato.atenciones {
        background: linear-gradient(135deg, #eadfff, #f6f1ff);
        border-color: #d8c5ff;
        --color-principal: #7545bd;
        --color-fondo-icono: #ddceff;
      }

      /* FOTOGRAFÍAS */
      .icono {
        position: relative;
        z-index: 2;
        display: grid;
        place-items: center;
        flex: 0 0 68px;
        width: 68px;
        height: 68px;
        padding: 5px;
        border-radius: 20px;
        background: rgba(255, 255, 255, .85);
        box-shadow: 0 6px 15px rgba(40, 60, 50, .10);
        box-sizing: border-box;
        transition: transform .3s ease;
      }

      .imagen-icono {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 15px;
      }

      .icono mat-icon {
        font-size: 32px;
        width: 32px;
        height: 32px;
        color: var(--color-principal);
      }

      .dato:hover .icono {
        transform: scale(1.08) rotate(-3deg);
      }

      /* CONTENIDO */
      .contenido {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .contenido strong {
        color: var(--color-principal);
        font-size: 2.2rem;
        font-weight: 850;
        line-height: 1;
        letter-spacing: -1px;
      }

      .etiqueta {
        color: #526b63;
        font-size: .92rem;
        font-weight: 650;
      }

      /* DECORACIÓN */
      .decoracion {
        position: absolute;
        right: -28px;
        bottom: -45px;
        width: 125px;
        height: 125px;
        border-radius: 50%;
        background: var(--color-fondo-icono);
        opacity: .55;
        pointer-events: none;
      }

      @media (max-width: 600px) {
        .dato {
          min-height: 95px;
          padding: 14px;
          gap: 12px;
          border-radius: 17px;
        }

        .icono {
          flex-basis: 52px;
          width: 52px;
          height: 52px;
          border-radius: 15px;
        }

        .contenido strong {
          font-size: 1.8rem;
        }

        .etiqueta {
          font-size: .78rem;
        }
      }
    `,
  ],
})
export class TarjetaDatoComponent {
  @Input({ required: true }) valor!: string | number;
  @Input({ required: true }) etiqueta!: string;
  @Input() icono = 'insights';

  get imagen(): string | null {
    const imagenes: Record<string, string> = {
      pets: 'assets/vetcare-mascotas.png',
      event: 'assets/vetcare-calendario-real.jpg',
      notifications_active: 'assets/vetcare-proximas.png',
      medical_services: 'assets/vetcare-historial-real.jpg'
    };

    return imagenes[this.icono] || null;
  }
}
