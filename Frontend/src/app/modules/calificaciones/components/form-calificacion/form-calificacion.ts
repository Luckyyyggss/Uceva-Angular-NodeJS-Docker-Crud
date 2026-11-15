import { Component, EventEmitter, inject, Input, OnChanges, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Student } from '../../../students/interfaces/student';
import {
  Calificacion, CourseOption, CreateCalificacionRequest, NOTA_MAXIMA, NOTA_MINIMA
} from '../../interfaces/calificacion';

/** Formulario reutilizado por las páginas de creación y actualización. */
@Component({
  selector: 'app-form-calificacion',
  imports: [ReactiveFormsModule],
  templateUrl: './form-calificacion.html',
})
export class FormCalificacion implements OnChanges {

  @Input() calificacion: Calificacion | null = null;
  @Input() students: Student[] = [];
  @Input() courses: CourseOption[] = [];
  /** Id sugerido al crear (el backend exige enviarlo). */
  @Input() suggestedId: number | null = null;
  /** En edición el id no se puede cambiar. */
  @Input() idReadonly = false;
  @Input() submitLabel = 'Guardar calificación';
  @Input() saving = false;
  @Output() formSubmit = new EventEmitter<CreateCalificacionRequest>();
  @Output() formCancel = new EventEmitter<void>();

  private fb = inject(FormBuilder);

  notaMin = NOTA_MINIMA;
  notaMax = NOTA_MAXIMA;

  form = this.fb.nonNullable.group({
    id: [0, [Validators.required, Validators.min(1)]],
    student_id: [0, [Validators.required, Validators.min(1)]],
    course_id: [0, [Validators.required, Validators.min(1)]],
    grade: [0, [Validators.required, Validators.min(NOTA_MINIMA), Validators.max(NOTA_MAXIMA)]],
    comments: ['', Validators.maxLength(255)],
    status: [true],
  });

  ngOnChanges(): void {
    if (this.calificacion) {
      const { id, student_id, course_id, grade, comments, status } = this.calificacion;
      this.form.patchValue({ id, student_id, course_id, grade, comments: comments ?? '', status });
    } else if (this.suggestedId !== null && !this.form.controls.id.dirty) {
      this.form.controls.id.setValue(this.suggestedId);
    }
    if (this.idReadonly) this.form.controls.id.disable();
  }

  isInvalid(control: string): boolean {
    const c = this.form.get(control);
    return !!c && c.touched && c.invalid;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.formSubmit.emit({
      id: Number(value.id),
      student_id: Number(value.student_id),
      course_id: Number(value.course_id),
      grade: Number(value.grade),
      comments: value.comments,
      status: value.status,
    });
  }
}
