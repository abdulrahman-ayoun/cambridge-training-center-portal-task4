import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
  selector: 'admin-nav',
  imports: [RouterLink, RouterLinkActive],
  template: ` <nav aria-label="Administration">
    <a
      routerLink="/admin"
      routerLinkActive="current"
      [routerLinkActiveOptions]="{ exact: true }"
      ariaCurrentWhenActive="page"
      >Dashboard</a
    >
    <a routerLink="/admin/centers" routerLinkActive="current" ariaCurrentWhenActive="page"
      >Manage Training Centers</a
    >
    <a routerLink="/admin/trainers" routerLinkActive="current" ariaCurrentWhenActive="page"
      >Manage Trainers</a
    >
    <a routerLink="/">Back to Public Website ↗</a>
  </nav>`,
  styles: [
    `
      nav {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 32px;
        border-bottom: 1px solid var(--border);
        padding-bottom: 14px;
      }
      a {
        padding: 8px 12px;
        border-radius: 6px;
        color: var(--blue);
        font-weight: bold;
      }
      a:hover,
      .current {
        background: var(--light-blue);
        color: var(--navy);
      }
      @media (max-width: 620px) {
        nav {
          display: grid;
        }
      }
    `,
  ],
})
export class AdminNav {}
