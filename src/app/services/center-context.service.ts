import { Injectable, computed, inject, signal } from '@angular/core';
import { TrainingCenterService } from './training-center.service';
@Injectable({ providedIn: 'root' })
export class CenterContextService {
  private directory = inject(TrainingCenterService);
  readonly centers = this.directory.all;
  private id = signal<number | null>(null);
  readonly selectedId = this.id.asReadonly();
  readonly center = computed(() => this.directory.findById(this.id() ?? NaN));
  readonly selection = computed(() => {
    const center = this.center();
    return center ? [center] : [];
  });
  select(id: number | null) {
    if (id !== null && !this.directory.findById(id)) throw new Error('Unknown center');
    this.id.set(id);
  }
  requireId() {
    const center = this.center();
    if (!center) throw new Error('Select a center first');
    return center.id;
  }
}
