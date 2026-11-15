import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Button } from '../../../shared/components/button/button';
import { ButtonConfig } from '../../../shared/interfaces/button';
import { TableEvent } from '../../../shared/interfaces/table';
import { AlertService } from '../../../shared/services/alert.service';
import { getErrorMessage } from '../../../shared/utils/http-error';
import { Student } from '../../../students/interfaces/student';
import { StudentService } from '../../../students/services/student.service';
import { TableCalificaciones } from '../../components/table-calificaciones/table-calificaciones';
import { Calificacion, CourseOption } from '../../interfaces/calificacion';
import { CalificacionService } from '../../services/calificacion.service';
import { CourseOptionsService } from '../../services/course-options.service';

@Component({
  selector: 'app-list-calificaciones',
  imports: [Button, TableCalificaciones],
  templateUrl: './list-calificaciones.html',
})
export class ListCalificaciones implements OnInit {

  calificaciones: Calificacion[] = [];
  students: Student[] = [];
  courses: CourseOption[] = [];

  createButtonConfig: ButtonConfig = {
    id: 'create-calificacion-button',
    title: 'Registrar calificación',
    type: 'primary',
    icon: 'plus-lg',
  };

  private router = inject(Router);
  private alertService = inject(AlertService);
  private calificacionService = inject(CalificacionService);
  private studentService = inject(StudentService);
  private courseService = inject(CourseOptionsService);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    forkJoin({
      calificaciones: this.calificacionService.getAll(),
      students: this.studentService.getAll(),
      courses: this.courseService.getAll(),
    }).subscribe({
      next: ({ calificaciones, students, courses }) => {
        this.calificaciones = calificaciones;
        this.students = students;
        this.courses = courses;
      },
      error: (error) => this.alertService.toast(
        getErrorMessage(error, 'Error al consultar las calificaciones'), 'error'
      ),
    });
  }

  createCalificacion(): void {
    this.router.navigateByUrl('/calificaciones/create');
  }

  tableEvents({ id, action }: TableEvent): void {
    switch (action) {
      case 'detail':
        this.router.navigateByUrl(`/calificaciones/detail/${id}`);
        break;
      case 'edit':
        this.router.navigateByUrl(`/calificaciones/update/${id}`);
        break;
      case 'delete':
        this.delete(id);
        break;
    }
  }

  async delete(id: number): Promise<void> {
    const confirmed = await this.alertService.confirm(
      '¿Está seguro?', `Se va a eliminar la calificación ${id}`
    );
    if (!confirmed) return;

    this.calificacionService.delete(id).subscribe({
      next: () => {
        this.alertService.toast('Calificación eliminada correctamente', 'success');
        this.load();
      },
      error: (error) => this.alertService.toast(
        getErrorMessage(error, 'Error al eliminar la calificación'), 'error'
      ),
    });
  }

}
