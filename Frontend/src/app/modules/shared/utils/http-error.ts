import { HttpErrorResponse } from '@angular/common/http';

/**
 * Extrae un mensaje legible de un error HTTP.
 * Si el backend no responde (status 0) avisa que no hay conexión con el servidor.
 */
export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'No hay conexión con el servidor. Verifique que el backend esté ejecutándose.';
    }
    const body = error.error;
    if (typeof body === 'string' && body.trim()) return body;
    if (body?.error && typeof body.error === 'string') return body.error;
    if (body?.message && typeof body.message === 'string') return body.message;
  }
  return fallback;
}
