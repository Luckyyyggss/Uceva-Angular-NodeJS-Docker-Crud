import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../../students/interfaces/student';
import { TableActions } from '../../../shared/components/table-actions/table-actions';
import { TableEvent } from '../../../shared/interfaces/table';
import { Calificacion, CourseOption, NOTA_APROBATORIA } from '../../interfaces/calificacion';

@Component({
  selector: 'app-table-calificaciones',
  imports: [TableActions],
  templateUrl: './table-calificaciones.html',
})
export class TableCalificaciones {
  @Input() calificaciones: Calificacion[] = [];
  @Input() students: Student[] = [];
  @Input() courses: CourseOption[] = [];
  @Output() onClickActions = new EventEmitter<TableEvent>();

  aprobatoria = NOTA_APROBATORIA;

  studentName(id: number): string {
    return this.students.find((s) => s.id === id)?.name ?? `Estudiante ${id}`;
  }

  courseName(id: number): string {
    return this.courses.find((c) => c.id === id)?.name ?? `Curso ${id}`;
  }
}
