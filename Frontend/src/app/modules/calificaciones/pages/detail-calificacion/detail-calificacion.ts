import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Back } from '../../../shared/components/back/back';
import { AlertService } from '../../../shared/services/alert.service';
import { getErrorMessage } from '../../../shared/utils/http-error';
import { StudentService } from '../../../students/services/student.service';
import { Calificacion, NOTA_APROBATORIA } from '../../interfaces/calificacion';
import { CalificacionService } from '../../services/calificacion.service';
import { CourseOptionsService } from '../../services/course-options.service';

@Component({
  selector: 'app-detail-calificacion',
  imports: [Back],
  templateUrl: './detail-calificacion.html',
})
export class DetailCalificacion implements OnInit {

  calificacion: Calificacion | null = null;
  studentName = '';
  courseName = '';
  aprobatoria = NOTA_APROBATORIA;

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private alertService = inject(AlertService);
  private calificacionService = inject(CalificacionService);
  private studentService = inject(StudentService);
  private courseService = inject(CourseOptionsService);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    forkJoin({
      calificacion: this.calificacionService.getById(id),
      students: this.studentService.getAll(),
      courses: this.courseService.getAll(),
    }).subscribe({
      next: ({ calificacion, students, courses }) => {
        if (!calificacion) {
          this.alertService.toast('La calificación no existe', 'error');
          this.router.navigateByUrl('/calificaciones');
          return;
        }
        this.calificacion = calificacion;
        this.studentName = students.find((s) => s.id === calificacion.student_id)?.name
          ?? `Estudiante ${calificacion.student_id}`;
        this.courseName = courses.find((c) => c.id === calificacion.course_id)?.name
          ?? `Curso ${calificacion.course_id}`;
      },
      error: (error) => {
        this.alertService.toast(getErrorMessage(error, 'Error al consultar la calificación'), 'error');
        this.router.navigateByUrl('/calificaciones');
      },
    });
  }

}
