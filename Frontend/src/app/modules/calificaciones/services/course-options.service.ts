import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_URL } from '../../shared/config/api.config';
import { CourseOption } from '../interfaces/calificacion';

/** Consulta los cursos del backend para mostrarlos en el módulo de calificaciones. */
@Injectable({
  providedIn: 'root',
})
export class CourseOptionsService {

  private http = inject(HttpClient);
  private url = `${API_URL}/courses`;

  getAll(): Observable<CourseOption[]> {
    return this.http.get<CourseOption[]>(this.url).pipe(
      map((courses) => courses.map(({ id, name }) => ({ id, name })))
    );
  }

}
