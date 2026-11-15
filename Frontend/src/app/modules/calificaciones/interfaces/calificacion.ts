export interface Calificacion {
  id: number;
  student_id: number;
  course_id: number;
  grade: number;
  comments?: string;
  status: boolean;
}

export type CreateCalificacionRequest = Calificacion;

export type UpdateCalificacionRequest = Omit<Calificacion, 'id'>;

/** Datos mínimos de un curso, usados para llenar el selector y mostrar nombres. */
export interface CourseOption {
  id: number;
  name: string;
}

export const NOTA_MINIMA = 0;
export const NOTA_MAXIMA = 5;
export const NOTA_APROBATORIA = 3;
