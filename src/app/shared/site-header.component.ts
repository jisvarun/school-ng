import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-site-header',
  template: `
    <div class="announcement">
      <span>Admissions open for 2026–27</span>
      <a routerLink="/contact">Come see what’s possible <span aria-hidden="true">↗</span></a>
    </div>
    <header class="site-header">
      <a class="brand" routerLink="/" aria-label="Brightwood Academy home" (click)="closeMenu()">
        <span class="brand-mark">B</span>
        <span class="brand-name">brightwood<span>ACADEMY</span></span>
      </a>
      <button
        class="menu-toggle"
        type="button"
        [attr.aria-expanded]="isMenuOpen()"
        aria-label="Toggle navigation"
        (click)="isMenuOpen.update((open) => !open)"
      >
        <span></span><span></span>
      </button>
      <nav class="main-nav" [class.is-open]="isMenuOpen()" aria-label="Main navigation">
        @for (link of links; track link.path) {
          <a
            [routerLink]="link.path"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: link.path === '/' }"
            (click)="closeMenu()"
          >{{ link.label }}</a>
        }
        <a class="nav-cta" routerLink="/contact" (click)="closeMenu()">Visit our school <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  `,
})
export class SiteHeaderComponent {
  readonly isMenuOpen = signal(false);
  readonly links = [
    { label: 'Our story', path: '/about' },
    { label: 'Our people', path: '/faculty' },
    { label: 'Journal', path: '/news' },
    { label: 'Contact', path: '/contact' },
  ];

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
