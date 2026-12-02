import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';
import { ContactSubmissionsService } from '../data/contact-submissions.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="contact-hero">
      <div>
        <span class="eyebrow eyebrow-light">WE’D LOVE TO HEAR FROM YOU</span>
        <h1>Let’s start a<br /><em>conversation.</em></h1>
        <p>Big question, small question, just-wondering question—we’re all ears.</p>
      </div>
      <span class="contact-spark" aria-hidden="true">✳</span>
    </section>
    <section class="contact-layout section-wrap">
      <div class="contact-info">
        <span class="eyebrow">COME SAY HELLO</span>
        <h2>We’ll put the kettle on.</h2>
        <p>Come see the classrooms, meet a few of our people, and get a feel for the place. No fancy presentation, just a real conversation.</p>
        <div class="contact-detail"><span class="detail-icon">↗</span><div><span class="eyebrow">FIND THE FRONT DOOR</span><p>42, Green Park Road<br />New Delhi, India 110016</p></div></div>
        <div class="contact-detail"><span class="detail-icon">✉</span><div><span class="eyebrow">DROP US A NOTE</span><p><a href="mailto:hello@brightwood.edu">hello&#64;brightwood.edu</a><br /><a href="tel:+911141234567">+91 11 4123 4567</a></p></div></div>
        <a class="text-link" routerLink="/submissions">View saved messages <span aria-hidden="true">→</span></a>
      </div>
      <div class="contact-form-wrap">
        <span class="eyebrow">SEND A MESSAGE</span>
        <h2>What’s on your mind?</h2>
        @if (isSubmitted()) {
          <div class="form-success" role="status">
            <span class="success-icon">✓</span>
            <h3>Message received. Thank you!</h3>
            <p>Your note is saved in this browser. We’ll be in touch soon.</p>
            <button type="button" class="text-link" (click)="writeAnother()">Write another message <span aria-hidden="true">↗</span></button>
          </div>
        } @else {
          <form [formGroup]="contactForm" (ngSubmit)="submit()" novalidate>
            <div class="form-row">
              <div class="form-field">
                <label for="name">Your name <span>*</span></label>
                <input id="name" type="text" formControlName="name" placeholder="e.g. Sam Sharma" autocomplete="name" />
                @if (contactForm.controls.name.touched && contactForm.controls.name.invalid) {
                  <small class="field-error">Please enter your name (at least 2 characters).</small>
                }
              </div>
              <div class="form-field">
                <label for="email">Email address <span>*</span></label>
                <input id="email" type="email" formControlName="email" placeholder="you@example.com" autocomplete="email" />
                @if (contactForm.controls.email.touched && contactForm.controls.email.invalid) {
                  <small class="field-error">Enter a valid email address.</small>
                }
              </div>
            </div>
            <div class="form-field">
              <label for="phone">Phone number <span class="optional">(optional)</span></label>
              <input id="phone" type="tel" formControlName="phone" placeholder="+91 98765 43210" autocomplete="tel" />
            </div>
            <div class="form-field">
              <label for="message">Your message <span>*</span></label>
              <textarea id="message" rows="5" formControlName="message" placeholder="Tell us what you’d like to know…" maxlength="1200"></textarea>
              <div class="field-foot">
                @if (contactForm.controls.message.touched && contactForm.controls.message.invalid) {
                  <small class="field-error">A message of at least 10 characters helps us point you in the right direction.</small>
                } @else { <span></span> }
                <small>{{ contactForm.controls.message.value.length }}/1200</small>
              </div>
            </div>
            @if (submissions.error(); as error) { <p class="form-error" role="alert">{{ error }}</p> }
            <button class="button button-dark submit-button" type="submit" [disabled]="contactForm.invalid || isSubmitting()">
              @if (isSubmitting()) { <span class="button-spinner" aria-hidden="true"></span> Sending your note… }
              @else { Send your message <span aria-hidden="true">↗</span> }
            </button>
            <p class="privacy-note">Your message is stored locally in this browser for this learning demo.</p>
          </form>
        }
      </div>
    </section>
  `,
})
export class ContactComponent {
  private readonly formBuilder = inject(FormBuilder).nonNullable;
  private readonly destroyRef = inject(DestroyRef);
  readonly submissions = inject(ContactSubmissionsService);
  readonly isSubmitting = signal(false);
  readonly isSubmitted = signal(false);
  readonly contactForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1200)]],
  });

  constructor() {
    afterNextRender(() => this.submissions.load());
  }

  submit(): void {
    if (this.contactForm.invalid || this.isSubmitting()) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    timer(750).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      const saved = this.submissions.add(this.contactForm.getRawValue());
      this.isSubmitting.set(false);
      if (saved) {
        this.contactForm.reset();
        this.isSubmitted.set(true);
      }
    });
  }

  writeAnother(): void {
    this.isSubmitted.set(false);
  }
}
