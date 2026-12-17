import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CenterContextService } from '../services/center-context.service';
import { StudentService } from '../services/student.service';
import { CourseService } from '../services/course.service';
import { TrainerService } from '../services/trainer.service';
@Component({
  imports: [RouterLink],
  styleUrl: './portal.css',
  template: ` @if (context.center(); as center) {
    <p class="eyebrow">Center dashboard</p>
    <h2>{{ center.name }}</h2>
    <p>{{ center.location }}</p>
    <p class="description">{{ center.description }}</p>
    <p>
      <span class="status-badge" [class.off]="center.accreditationStatus === 'Inactive'">{{
        center.accreditationStatus
      }}</span>
      · Accredited on {{ center.accreditationDate }}
    </p>
    <div class="metrics">
      <a routerLink="/center/students"
        >Students<strong>{{ students.selected().length }}</strong
        >Manage students →</a
      >
      <a routerLink="/center/courses"
        >Courses<strong>{{ courses.selected().length }}</strong
        >Manage courses →</a
      >
      <a routerLink="/center/trainers"
        >Associated trainers<strong>{{ trainers.byCenter(center.id).length }}</strong
        >View trainers →</a
      >
    </div>
  }`,
  styles: [
    `
      .description {
        margin: 12px 0;
      }
      .metrics {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
        gap: 18px;
        margin: 28px 0;
      }
      .metrics a {
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 22px;
        color: var(--blue);
        font-weight: bold;
        background: linear-gradient(white, #f4f9ff);
      }
      .metrics a:hover {
        border-color: var(--blue);
      }
      strong {
        display: block;
        font-size: 2.4rem;
        color: var(--navy);
      }
    `,
  ],
})
export class CenterDashboard {
  readonly context = inject(CenterContextService);
  readonly students = inject(StudentService);
  readonly courses = inject(CourseService);
  readonly trainers = inject(TrainerService);
}
