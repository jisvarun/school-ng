import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';

@Component({
  selector: 'app-page-loader',
  template: `
    @if (isVisible()) {
      <div class="page-loader fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6" role="status" aria-label="Loading Brightwood Academy">
        <span class="loader-mark">B</span>
        <span class="loader-line"></span>
      </div>
    }
  `,
})
export class PageLoaderComponent implements OnInit {
  readonly isVisible = signal(true);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.setTimeout(() => this.isVisible.set(false), 650);
    }
  }
}
