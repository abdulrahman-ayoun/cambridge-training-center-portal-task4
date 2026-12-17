import { TrainerService } from '../../services/trainer.service';
import { TrainingCenterService } from '../../services/training-center.service';
import { DatePipe } from '@angular/common';
import { Component, inject, computed, signal } from '@angular/core';

@Component({
  imports: [DatePipe],
  selector: 'app-trainers',
  styleUrl: './trainers.css',
  templateUrl: './trainers.html',
})
export class Trainers {
  private readonly publicTrainers = inject(TrainerService).accredited;
  private centers = inject(TrainingCenterService);
  protected readonly query = signal('');

  // Case-insensitive search by name, applied on top of the accreditation filters.
  protected readonly results = computed(() => {
    const text = this.query().trim().toLowerCase();
    return this.publicTrainers().filter((trainer) => trainer.name.toLowerCase().includes(text));
  });

  protected readonly emptyMessage = computed(() =>
    this.publicTrainers().length === 0
      ? 'No accredited trainers are available right now. Please check back later.'
      : `No trainers match "${this.query().trim()}". Try a different name.`,
  );

  // Look up the center name using trainingCenterId.
  protected centerName(trainingCenterId: number): string {
    return this.centers.findById(trainingCenterId)?.name ?? '';
  }
}
