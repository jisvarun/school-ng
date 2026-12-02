import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class ContactSubmissionsService {
  private readonly storageKey = 'brightwood-contact-submissions';
  private readonly platformId = inject(PLATFORM_ID);
  readonly submissions = signal<ContactSubmission[]>([]);
  readonly error = signal<string | null>(null);

  load(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    try {
      const saved = localStorage.getItem(this.storageKey);
      const parsed: unknown = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed) || !parsed.every(isContactSubmission)) {
        throw new Error('Stored messages have an invalid format.');
      }
      this.submissions.set(parsed);
      this.error.set(null);
    } catch {
      this.error.set('Saved messages could not be read from this browser.');
    }
  }

  add(submission: Omit<ContactSubmission, 'id' | 'createdAt'>): boolean {
    const next: ContactSubmission[] = [
      { ...submission, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
      ...this.submissions(),
    ];

    if (!this.persist(next)) return false;
    this.submissions.set(next);
    return true;
  }

  remove(id: string): boolean {
    const next = this.submissions().filter((submission) => submission.id !== id);
    if (!this.persist(next)) return false;
    this.submissions.set(next);
    return true;
  }

  clear(): boolean {
    if (!this.persist([])) return false;
    this.submissions.set([]);
    return true;
  }

  private persist(submissions: ContactSubmission[]): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      this.error.set('Messages can only be saved in a browser.');
      return false;
    }

    try {
      localStorage.setItem(this.storageKey, JSON.stringify(submissions));
      this.error.set(null);
      return true;
    } catch {
      this.error.set('Your message could not be saved. Check browser storage and try again.');
      return false;
    }
  }

}

function isContactSubmission(value: unknown): value is ContactSubmission {
  if (typeof value !== 'object' || value === null) return false;
  const submission = value as Record<string, unknown>;
  return (
    typeof submission['id'] === 'string' &&
    typeof submission['name'] === 'string' &&
    typeof submission['email'] === 'string' &&
    typeof submission['phone'] === 'string' &&
    typeof submission['message'] === 'string' &&
    typeof submission['createdAt'] === 'string'
  );
}
