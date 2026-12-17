import { Component, inject } from '@angular/core';
import { AdminNav } from './nav';
import { TrainingCenterService } from '../services/training-center.service';
import { TrainerService } from '../services/trainer.service';
@Component({
  imports: [AdminNav],
  styleUrl: './admin.css',
  template: ` <section class="section">
    <admin-nav />
    <p class="eyebrow">Accreditation overview</p>
    <h1>Admin Dashboard</h1>
    <div class="summary">
      @for (group of groups; track group.title) {
        <article>
          <h2>{{ group.title }}</h2>
          <dl>
            <div>
              <dt>Total</dt>
              <dd>{{ group.service.all().length }}</dd>
            </div>
            <div>
              <dt>Active</dt>
              <dd>{{ group.service.active().length }}</dd>
            </div>
            <div>
              <dt>Inactive</dt>
              <dd>{{ group.service.all().length - group.service.active().length }}</dd>
            </div>
          </dl>
        </article>
      }
    </div>
    <p>
      Trainer counts reflect individual accreditation. Public listings also require an active
      center.
    </p>
  </section>`,
})
export class Dashboard {
  readonly groups = [
    { title: 'Training Centers', service: inject(TrainingCenterService) },
    { title: 'Trainers', service: inject(TrainerService) },
  ];
}
