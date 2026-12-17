import { Injectable, inject, computed } from '@angular/core';
import { Course } from '../models/course';
import { CenterContextService } from './center-context.service';
import { TrainerService } from './trainer.service';
import { CourseStore } from './course-store';
export function validDate(text: string) {
  const date = new Date(text);
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(text) &&
    Number.isFinite(date.valueOf()) &&
    date.toISOString().slice(0, 10) === text
  );
}
type Draft = Omit<Course, 'id' | 'trainingCenterId'>;
@Injectable({ providedIn: 'root' })
export class CourseService {
  private context = inject(CenterContextService);
  private trainers = inject(TrainerService);
  private records = inject(CourseStore).records;
  readonly all = this.records.asReadonly();
  private nextId = Math.max(0, ...this.all().map((row) => row.id)) + 1;
  readonly selected = computed(() => {
    const id = this.context.selectedId();
    return id === null ? [] : this.byCenter(id);
  });
  byCenter(id: number) {
    return this.all().filter((row) => row.trainingCenterId === id);
  }
  findById(id: number) {
    return this.all().find((row) => row.id === id);
  }
  private checkOwner(id: number) {
    if (this.findById(id)?.trainingCenterId !== this.context.requireId())
      throw new Error('Record outside selected center');
  }
  private prepare(data: Draft, id: number): Course {
    const trainingCenterId = this.context.requireId();
    if (this.trainers.findById(data.trainerId)?.trainingCenterId !== trainingCenterId)
      throw new Error('Select a trainer from this center');
    if (!Number.isFinite(data.trainingHours) || data.trainingHours <= 0)
      throw new Error('Hours must be positive');
    if (!validDate(data.startDate) || !validDate(data.endDate) || data.endDate < data.startDate)
      throw new Error('Invalid course dates');
    if (!data.title.trim() || !data.description.trim()) throw new Error('Missing course details');
    return { ...data, id, trainingCenterId };
  }
  add(data: Draft) {
    const row = this.prepare(data, this.nextId++);
    this.records.update((rows) => [...rows, row]);
    return row.id;
  }
  update(id: number, data: Draft) {
    this.checkOwner(id);
    const updated = this.prepare(data, id);
    this.records.update((rows) => rows.map((row) => (row.id === id ? updated : row)));
  }
  remove(id: number) {
    this.checkOwner(id);
    this.records.update((rows) => rows.filter((row) => row.id !== id));
  }
}
