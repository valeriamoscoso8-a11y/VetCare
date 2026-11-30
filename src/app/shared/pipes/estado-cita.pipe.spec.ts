
import { EstadoCitaPipe } from './estado-cita.pipe';

describe('EstadoCitaPipe', () => {
  let pipe: EstadoCitaPipe;

  beforeEach(() => {
    pipe = new EstadoCitaPipe();
  });

  it('debe mostrar correctamente los nombres de los estados', () => {
    expect(pipe.transform('programada')).toBe('Programada');
    expect(pipe.transform('pendiente')).toBe('Pendiente');
    expect(pipe.transform('confirmada')).toBe('Confirmada');
    expect(pipe.transform('atendida')).toBe('Atendida');
    expect(pipe.transform('cancelada')).toBe('Cancelada');
  });

  it('debe devolver la clase correspondiente', () => {
    expect(pipe.transform('programada', 'clase')).toBe('estado-programada');
    expect(pipe.transform('pendiente', 'clase')).toBe('estado-pendiente');
    expect(pipe.transform('confirmada', 'clase')).toBe('estado-confirmada');
    expect(pipe.transform('atendida', 'clase')).toBe('estado-atendida');
    expect(pipe.transform('cancelada', 'clase')).toBe('estado-cancelada');
  });

  it('debe devolver los iconos correspondientes', () => {
    expect(pipe.transform('programada', 'icono')).toBe('event');
    expect(pipe.transform('pendiente', 'icono')).toBe('schedule');
    expect(pipe.transform('confirmada', 'icono')).toBe('event_available');
    expect(pipe.transform('atendida', 'icono')).toBe('check_circle');
    expect(pipe.transform('cancelada', 'icono')).toBe('cancel');
  });
});
