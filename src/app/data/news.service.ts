import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

interface AlgoliaNewsResponse {
  hits: Array<{
    objectID: string;
    title: string | null;
    url: string | null;
    created_at: string;
    points: number | null;
    author: string;
  }>;
}

export interface NewsArticle {
  id: string;
  title: string;
  url: string;
  publishedAt: string;
  points: number;
  author: string;
}

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = 'https://hn.algolia.com/api/v1/search';

  getEducationNews(query = 'education'): Observable<NewsArticle[]> {
    const params = new HttpParams()
      .set('query', query)
      .set('tags', 'story')
      .set('hitsPerPage', '8');

    return this.http.get<AlgoliaNewsResponse>(this.endpoint, { params }).pipe(
      map((response) =>
        response.hits.flatMap((hit) => {
          if (!hit.title || !hit.url) return [];
          return [{
            id: hit.objectID,
            title: hit.title,
            url: hit.url,
            publishedAt: hit.created_at,
            points: hit.points ?? 0,
            author: hit.author,
          }];
        }),
      ),
    );
  }
}
