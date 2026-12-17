import { Injectable, signal } from '@angular/core';
import { COURSES } from '../mock-data/courses';
import { Course } from '../models/course';
// Shared with TrainerService so a reassignment cannot orphan an existing course.
@Injectable({ providedIn: 'root' })
export class CourseStore {
  readonly records = signal<readonly Course[]>(COURSES);
}
