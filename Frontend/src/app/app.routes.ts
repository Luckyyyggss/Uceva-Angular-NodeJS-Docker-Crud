import { Routes } from '@angular/router';
import { ListStudents } from './modules/students/pages/list-students/list-students';
import { CreateStudent } from './modules/students/pages/create-student/create-student';
import { DetailStudent } from './modules/students/pages/detail-student/detail-student';
import { UpdateStudent } from './modules/students/pages/update-student/update-student';
import { ListCourses } from './modules/courses/pages/list-courses/list-courses';
import { CreateCourse } from './modules/courses/pages/create-course/create-course';
import { DetailCourse } from './modules/courses/pages/detail-course/detail-course';
import { UpdateCourse } from './modules/courses/pages/update-course/update-course';
import { ListHorarios } from './modules/horarios/pages/list-horarios/list-horarios';
import { CreateHorario } from './modules/horarios/pages/create-horario/create-horario';
import { DetailHorario } from './modules/horarios/pages/detail-horario/detail-horario';
import { UpdateHorario } from './modules/horarios/pages/update-horario/update-horario';
import { ListCalificaciones } from './modules/calificaciones/pages/list-calificaciones/list-calificaciones';
import { CreateCalificacion } from './modules/calificaciones/pages/create-calificacion/create-calificacion';
import { DetailCalificacion } from './modules/calificaciones/pages/detail-calificacion/detail-calificacion';
import { UpdateCalificacion } from './modules/calificaciones/pages/update-calificacion/update-calificacion';

export const routes: Routes = [
    { path: '', redirectTo: 'students', pathMatch: 'full' },
    { 
        path: 'students', 
        children: [
            { path: 'list', component: ListStudents },
            { path: 'create', component: CreateStudent },
            { path: 'update/:id', component: UpdateStudent },
            { path: 'detail/:id', component: DetailStudent },
            { path: '**', redirectTo: 'list' }
        ] 
    },
    { 
        path: 'horarios', 
        children: [
            { path: '', redirectTo: 'list', pathMatch: 'full' },
            { path: 'list', component: ListHorarios },
            { path: 'create', component: CreateHorario },
            { path: 'update/:id', component: UpdateHorario },
            { path: 'detail/:id', component: DetailHorario },
            { path: '**', redirectTo: 'list' }
        ] 
    },
    { 
        path: 'calificaciones', 
        children: [
            { path: '', redirectTo: 'list', pathMatch: 'full' },
            { path: 'list', component: ListCalificaciones },
            { path: 'create', component: CreateCalificacion },
            { path: 'update/:id', component: UpdateCalificacion },
            { path: 'detail/:id', component: DetailCalificacion },
            { path: '**', redirectTo: 'list' }
        ] 
    },
    { 
        path: 'courses', 
        children: [
            { path: '', redirectTo: 'list', pathMatch: 'full' },
            { path: 'list', component: ListCourses },
            { path: 'create', component: CreateCourse },
            { path: 'update/:id', component: UpdateCourse },
            { path: 'detail/:id', component: DetailCourse },
            { path: '**', redirectTo: 'list' }
        ] 
    }
];
