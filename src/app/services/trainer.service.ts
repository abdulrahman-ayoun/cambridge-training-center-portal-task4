import { CourseStore } from './course-store';
import { Injectable, signal, computed, inject } from '@angular/core';
import { Trainer } from '../models/trainer';
import { TRAINERS } from '../mock-data/trainers';
import { TrainingCenterService } from './training-center.service';
type Draft = Omit<Trainer, 'id'>;
@Injectable({ providedIn: 'root' })
export class TrainerService {
  private centers = inject(TrainingCenterService);
  private courses = inject(CourseStore);
  byCenter(id: number) {
    return this.all().filter((t) => t.trainingCenterId === id);
  }
  canAssign(id: number, centerId: number) {
    return !this.courses
      .records()
      .some((c) => c.trainerId === id && c.trainingCenterId !== centerId);
  }
  private validate(data: Draft) {
    if (!this.centers.findById(data.trainingCenterId)) throw new Error('Unknown training center');
  }
  private records = signal<readonly Trainer[]>(TRAINERS);
  readonly all = this.records.asReadonly();
  readonly active = computed(() =>
    this.all().filter((item) => item.accreditationStatus === 'Active'),
  );
  readonly accredited = computed(() =>
    this.active().filter(
      (item) => this.centers.findById(item.trainingCenterId)?.accreditationStatus === 'Active',
    ),
  );
  findById(id: number) {
    return this.all().find((item) => item.id === id);
  }
  add(data: Draft) {
    this.validate(data);
    const id = Math.max(0, ...this.all().map((item) => item.id)) + 1;
    this.records.update((items) => [...items, { ...data, id }]);
    return id;
  }
  update(id: number, data: Draft) {
    if (!this.canAssign(id, data.trainingCenterId))
      throw new Error('Reassign courses before moving this trainer');
    this.validate(data);
    this.records.update((items) => items.map((item) => (item.id === id ? { ...data, id } : item)));
  }
  withdraw(id: number) {
    const item = this.findById(id);
    if (item) this.update(id, { ...item, accreditationStatus: 'Inactive' });
  }
}
