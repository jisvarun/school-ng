import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import { NewsArticle, NewsService } from '../data/news.service';

@Component({
  imports: [DatePipe, ReactiveFormsModule],
  template: `
    <section class="inner-hero news-hero">
      <span class="eyebrow">GOOD THINGS ARE HAPPENING</span>
      <h1>The Brightwood<br /><em>journal.</em></h1>
      <p>Fresh ideas, curious minds, and stories worth sharing—from our community and beyond.</p>
    </section>
    <section class="journal-section section-wrap">
      <div class="journal-heading">
        <div><span class="eyebrow">OUT IN THE WORLD</span><h2>Ideas in <em>the making.</em></h2></div>
        <form class="news-search" (ngSubmit)="search()">
          <label class="sr-only" for="news-query">Search news stories</label>
          <input id="news-query" [formControl]="query" placeholder="Try “science” or “design”" />
          <button type="submit" aria-label="Search stories">↗</button>
        </form>
      </div>
      <p class="news-source">Live stories from the free Hacker News Algolia API. Search by a topic you’re curious about.</p>

      @if (isLoading()) {
        <div class="news-state" role="status"><span class="inline-spinner"></span> Finding the latest stories…</div>
      } @else if (errorMessage()) {
        <div class="news-state news-error" role="alert">
          <span>{{ errorMessage() }}</span>
          <button class="text-link" type="button" (click)="search()">Try again <span aria-hidden="true">↗</span></button>
        </div>
      } @else if (articles().length === 0) {
        <div class="news-state">No stories came back for that search. Try another topic.</div>
      } @else {
        <div class="news-grid">
          @for (article of articles(); track article.id; let index = $index) {
            <article class="news-card" [class.news-featured]="index === 0">
              <div class="news-card-top"><span>{{ index === 0 ? 'EDITOR’S PICK' : 'FROM THE WEB' }}</span><span>{{ article.points }} points</span></div>
              <h3>{{ article.title }}</h3>
              <div class="news-card-meta"><span>{{ article.publishedAt | date:'mediumDate' }}</span><span>by {{ article.author }}</span></div>
              <a class="text-link" [href]="article.url" target="_blank" rel="noopener noreferrer">Read the story <span aria-hidden="true">↗</span></a>
            </article>
          }
        </div>
      }
      <div class="news-footnote"><span class="eyebrow">A LITTLE NOTE</span><p>Stories are fetched live from a public API and open on their original sites. Brightwood does not control external articles.</p></div>
    </section>
  `,
})
export class NewsComponent {
  private readonly newsService = inject(NewsService);
  private readonly destroyRef = inject(DestroyRef);
  readonly query = new FormControl('education', { nonNullable: true });
  readonly articles = signal<NewsArticle[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);
  private request: Subscription | undefined;

  constructor() {
    afterNextRender(() => this.search());
  }

  search(): void {
    const searchTerm = this.query.value.trim();
    if (!searchTerm) {
      this.request?.unsubscribe();
      this.isLoading.set(false);
      this.errorMessage.set('Enter a topic to search for stories.');
      this.articles.set([]);
      return;
    }

    this.request?.unsubscribe();
    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.request = this.newsService
      .getEducationNews(searchTerm)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (articles) => {
          this.articles.set(articles);
          this.isLoading.set(false);
        },
        error: (error: unknown) => {
          this.isLoading.set(false);
          this.errorMessage.set(
            error instanceof HttpErrorResponse
              ? 'The news feed is unavailable right now. Please try again in a moment.'
              : 'Something went wrong while loading stories.',
          );
        },
      });
  }
}
