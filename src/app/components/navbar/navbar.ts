import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly links = [
    { label: 'Home', path: '/', exact: true },
    { label: 'Training Centers', path: '/training-centers', exact: false },
    { label: 'Trainers', path: '/trainers', exact: false },
    { label: 'Admin', path: '/admin', exact: false },
    { label: 'Center Portal', path: '/center', exact: false },
  ];

  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
