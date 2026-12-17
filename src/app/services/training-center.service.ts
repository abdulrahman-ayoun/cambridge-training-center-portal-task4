import { Injectable, signal, computed } from '@angular/core';
import { TrainingCenter } from '../models/training-center';
import { TRAINING_CENTERS } from '../mock-data/training-centers';

type Draft = Omit<TrainingCenter, 'id'>;
@Injectable({ providedIn: 'root' })
export class TrainingCenterService {
  private records = signal<readonly TrainingCenter[]>(TRAINING_CENTERS);
  readonly all = this.records.asReadonly();
  readonly active = computed(() =>
    this.all().filter((item) => item.accreditationStatus === 'Active'),
  );
  readonly accredited = this.active;
  findById(id: number) {
    return this.all().find((item) => item.id === id);
  }
  add(data: Draft) {
    const id = Math.max(0, ...this.all().map((item) => item.id)) + 1;
    this.records.update((items) => [...items, { ...data, id }]);
    return id;
  }
  update(id: number, data: Draft) {
    this.records.update((items) => items.map((item) => (item.id === id ? { ...data, id } : item)));
  }
  withdraw(id: number) {
    const item = this.findById(id);
    if (item) this.update(id, { ...item, accreditationStatus: 'Inactive' });
  }
}
