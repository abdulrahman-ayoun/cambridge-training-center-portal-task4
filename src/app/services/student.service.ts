import { Injectable, inject, computed, signal } from '@angular/core';
import { Student } from '../models/student';
import { CenterContextService } from './center-context.service';
import { STUDENTS } from '../mock-data/students';
type Draft = Omit<Student, 'id' | 'trainingCenterId'>;
@Injectable({ providedIn: 'root' })
export class StudentService {
  private context = inject(CenterContextService);

  private records = signal<readonly Student[]>(STUDENTS);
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
  private prepare(data: Draft, id: number): Student {
    const trainingCenterId = this.context.requireId();
    if (!data.fullName.trim() || !data.phone.trim() || !/^\S+@[^@\s]+$/.test(data.email))
      throw new Error('Invalid student details');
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
