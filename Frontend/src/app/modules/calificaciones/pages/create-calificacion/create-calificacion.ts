import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Back } from '../../../shared/components/back/back';
import { AlertService } from '../../../shared/services/alert.service';
import { getErrorMessage } from '../../../shared/utils/http-error';
import { Student } from '../../../students/interfaces/student';
import { StudentService } from '../../../students/services/student.service';
import { FormCalificacion } from '../../components/form-calificacion/form-calificacion';
import { CourseOption, CreateCalificacionRequest } from '../../interfaces/calificacion';
import { CalificacionService } from '../../services/calificacion.service';
import { CourseOptionsService } from '../../services/course-options.service';

@Component({
  selector: 'app-create-calificacion',
  imports: [Back, FormCalificacion],
  templateUrl: './create-calificacion.html',
})
export class CreateCalificacion implements OnInit {

  students: Student[] = [];
  courses: CourseOption[] = [];
  suggestedId = 1;
  saving = false;

  private router = inject(Router);
  private alertService = inject(AlertService);
  private calificacionService = inject(CalificacionService);
  private studentService = inject(StudentService);
  private courseService = inject(CourseOptionsService);

  ngOnInit(): void {
    forkJoin({
      calificaciones: this.calificacionService.getAll(),
      students: this.studentService.getAll(),
      courses: this.courseService.getAll(),
    }).subscribe({
      next: ({ calificaciones, students, courses }) => {
        this.students = students;
        this.courses = courses;
        this.suggestedId = calificaciones.reduce((max, c) => Math.max(max, c.id), 0) + 1;
      },
      error: (error) => this.alertService.toast(
        getErrorMessage(error, 'Error al cargar los datos del formulario'), 'error'
      ),
    });
  }

  createCalificacion(calificacion: CreateCalificacionRequest): void {
    this.saving = true;
    this.calificacionService.create(calificacion).subscribe({
      next: () => {
        this.alertService.toast('Calificación registrada correctamente', 'success');
        this.goToList();
      },
      error: (error) => {
        this.saving = false;
        this.alertService.toast(getErrorMessage(error, 'Error al crear la calificación'), 'error');
      },
    });
  }

  goToList(): void {
    this.router.navigateByUrl('/calificaciones');
  }

}
