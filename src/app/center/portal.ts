import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CenterContextService } from '../services/center-context.service';
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styleUrl: './portal.css',
  template: ` <section class="section">
    <header>
      <div>
        <p>CAMBRIDGE</p>
        <h1>Training Center Portal</h1>
      </div>
      <label
        >Selected center
        <select
          #picker
          [value]="context.selectedId() ?? ''"
          (change)="context.select(picker.value ? +picker.value : null)"
        >
          <option value="">Select a training center</option>
          @for (center of context.centers(); track center.id) {
            <option [value]="center.id" [selected]="context.selectedId()===center.id">{{ center.name }}</option>
          }
        </select></label
      >
    </header>
    <nav aria-label="Training center">
      @for (link of links; track link.path) {
        <a
          [routerLink]="link.path"
          routerLinkActive="current"
          [routerLinkActiveOptions]="{ exact: true }"
          ariaCurrentWhenActive="page"
          >{{ link.name }}</a
        >
      }
    </nav>
    <!-- A new outlet discards unsaved forms and search terms when the center changes. -->
    @for (center of context.selection(); track center.id) {
      <router-outlet />
    } @empty {
      <p class="empty-message">
        No center selected. Choose a training center above to view this page.
      </p>
    }
  </section>`,
  styles: [
    `
      header {
        background: var(--navy);
        color: white;
        padding: 26px;
        border-radius: 14px;
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: center;
        flex-wrap: wrap;
      }
      header p {
        font-size: 0.74rem;
        letter-spacing: 0.18em;
        color: #b7dafa;
      }
      header label {
        font-size: 0.9rem;
        width: min(100%, 340px);
      }
      nav {
        display: flex;
        gap: 6px;
        margin: 16px 0 26px;
        border-bottom: 1px solid var(--border);
        flex-wrap: wrap;
      }
      nav a {
        padding: 10px 14px;
        font-weight: bold;
        color: var(--blue);
        border-bottom: 3px solid transparent;
      }
      nav a:hover,
      .current {
        background: var(--light-blue);
        border-color: var(--blue);
      }
      @media (max-width: 600px) {
        nav {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        nav a {
          padding: 8px 4px;
          text-align: center;
        }
      }
    `,
  ],
})
export class CenterPortal {
  readonly context = inject(CenterContextService);
  readonly links = [
    { path: '/center', name: 'Dashboard' },
    { path: '/center/students', name: 'Students' },
    { path: '/center/courses', name: 'Courses' },
    { path: '/center/trainers', name: 'Trainers' },
  ];
}
