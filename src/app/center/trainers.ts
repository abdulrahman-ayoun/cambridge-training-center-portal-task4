import { Component, inject, computed } from '@angular/core';
import { TrainerService } from '../services/trainer.service';
import { CenterContextService } from '../services/center-context.service';
@Component({
  styleUrl: './portal.css',
  template: ` <h2>Associated Trainers</h2>
    <p>Accreditation is managed by Admin.</p>
    @if (trainers().length) {
      <table aria-label="Associated trainers">
        <thead>
          <tr>
            <th>Name</th>
            <th>Specialization</th>
            <th>Status</th>
            <th>Accreditation date</th>
          </tr>
        </thead>
        <tbody>
          @for (t of trainers(); track t.id) {
            <tr>
              <td data-label="Name">{{ t.name }}</td>
              <td data-label="Specialization">{{ t.specialization }}</td>
              <td data-label="Status">
                <span class="status-badge" [class.off]="t.accreditationStatus === 'Inactive'">{{
                  t.accreditationStatus
                }}</span>
              </td>
              <td data-label="Accreditation date">{{ t.accreditationDate }}</td>
            </tr>
          }
        </tbody>
      </table>
    } @else {
      <p class="empty-message">No trainers are associated with this center.</p>
    }`,
})
export class AssociatedTrainers {
  private service = inject(TrainerService);
  private context = inject(CenterContextService);
  readonly trainers = computed(() => this.service.byCenter(this.context.selectedId() ?? NaN));
}
