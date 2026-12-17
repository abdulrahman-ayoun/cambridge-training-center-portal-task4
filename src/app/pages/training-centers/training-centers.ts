import { TrainingCenterService } from '../../services/training-center.service';
import { DatePipe } from '@angular/common';
import { Component, inject, computed, signal } from '@angular/core';

@Component({
  imports: [DatePipe],
  selector: 'app-training-centers',
  styleUrl: './training-centers.css',
  templateUrl: './training-centers.html',
})
export class TrainingCenters {
  private readonly publicCenters = inject(TrainingCenterService).accredited;

  protected readonly query = signal('');

  // Case-insensitive search by name, applied on top of the Active filter.
  protected readonly results = computed(() => {
    const text = this.query().trim().toLowerCase();
    return this.publicCenters().filter((center) => center.name.toLowerCase().includes(text));
  });

  protected readonly emptyMessage = computed(() =>
    this.publicCenters().length === 0
      ? 'No accredited training centers are available right now. Please check back later.'
      : `No training centers match "${this.query().trim()}". Try a different name.`,
  );
}
