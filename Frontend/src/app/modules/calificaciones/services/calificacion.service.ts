import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_URL } from '../../shared/config/api.config';
import { Calificacion, CreateCalificacionRequest, UpdateCalificacionRequest } from '../interfaces/calificacion';

@Injectable({
  providedIn: 'root',
})
export class CalificacionService {

  private http = inject(HttpClient);
  private url = `${API_URL}/calificaciones`;

  getAll(): Observable<Calificacion[]> {
    return this.http.get<Calificacion[]>(this.url).pipe(
      map((items) => items.map((c) => this.normalize(c)))
    );
  }

  getById(id: number): Observable<Calificacion> {
    return this.http.get<Calificacion>(`${this.url}/${id}`).pipe(map((c) => this.normalize(c)));
  }

  create(calificacion: CreateCalificacionRequest): Observable<Calificacion> {
    return this.http.post<Calificacion>(this.url, calificacion);
  }

  update(id: number, calificacion: UpdateCalificacionRequest): Observable<Calificacion> {
    return this.http.put<Calificacion>(`${this.url}/${id}`, calificacion);
  }

  delete(id: number): Observable<{ result: boolean }> {
    return this.http.delete<{ result: boolean }>(`${this.url}/${id}`);
  }

  /** PostgreSQL devuelve NUMERIC como texto ("4.50"); la interfaz trabaja con number. */
  private normalize(calificacion: Calificacion): Calificacion {
    return { ...calificacion, grade: Number(calificacion.grade) };
  }

}
