import { DatePipe } from '@angular/common';
import { afterNextRender, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactSubmissionsService } from '../data/contact-submissions.service';

@Component({
  imports: [DatePipe, RouterLink],
  template: `
    <section class="inner-hero submissions-hero">
      <span class="eyebrow">YOUR BROWSER, YOUR DATA</span>
      <h1>Notes we’ve<br /><em>saved.</em></h1>
      <p>Contact form messages stored in this browser. They stay here until you clear them.</p>
    </section>
    <section class="submissions-section section-wrap">
      <div class="submissions-heading">
        <div><span class="eyebrow">LOCAL STORAGE DEMO</span><h2>Your messages <em>({{ submissions.submissions().length }}).</em></h2></div>
        @if (submissions.submissions().length > 0) {
          <button class="text-link clear-button" type="button" (click)="clearAll()">Clear all <span aria-hidden="true">×</span></button>
        }
      </div>
      @if (submissions.error(); as error) { <div class="form-error storage-error" role="alert">{{ error }}</div> }
      @if (submissions.submissions().length === 0) {
        <div class="empty-state"><span aria-hidden="true">✳</span><h3>No saved messages just yet.</h3><p>Send us a note and it’ll show up here.</p><a class="button button-dark" routerLink="/contact">Write a message <span aria-hidden="true">↗</span></a></div>
      } @else {
        <div class="submission-list">
          @for (item of submissions.submissions(); track item.id) {
            <article class="submission-card">
              <div class="submission-card-head"><div><h3>{{ item.name }}</h3><span>{{ item.createdAt | date:'medium' }}</span></div><button type="button" class="remove-submission" [attr.aria-label]="'Delete message from ' + item.name" (click)="remove(item.id)">×</button></div>
              <div class="submission-contact"><a [href]="'mailto:' + item.email">{{ item.email }}</a>@if (item.phone) { <a [href]="'tel:' + item.phone">{{ item.phone }}</a> }</div>
              <p>{{ item.message }}</p>
            </article>
          }
        </div>
      }
      <div class="storage-explainer"><span class="eyebrow">WHAT’S HAPPENING UNDER THE HOOD?</span><p>These messages are saved with the browser’s <code>localStorage</code> API. Try refreshing this page—the data persists on this device. Clearing site data or using another browser removes or hides it.</p></div>
    </section>
  `,
})
export class SubmissionsComponent {
  readonly submissions = inject(ContactSubmissionsService);

  constructor() {
    afterNextRender(() => this.submissions.load());
  }

  remove(id: string): void {
    this.submissions.remove(id);
  }

  clearAll(): void {
    this.submissions.clear();
  }
}
