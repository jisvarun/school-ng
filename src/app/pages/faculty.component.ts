import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
    <section class="inner-hero">
      <span class="eyebrow">THE PEOPLE BEHIND THE POSSIBILITIES</span>
      <h1>Good people.<br /><em>Great teachers.</em></h1>
      <p>Meet the thoughtful, curious, wonderfully human educators who make Brightwood feel like Brightwood.</p>
    </section>
    <section class="faculty-section section-wrap">
      <div class="faculty-intro"><span class="eyebrow">OUR FACULTY</span><p>More than a lesson plan, our teachers bring patience, deep subject knowledge, and a genuine love of seeing young minds click.</p></div>
      <div class="faculty-grid">
        @for (teacher of faculty; track teacher.name) {
          <article class="faculty-card">
            <div class="faculty-photo"><img [src]="teacher.image" [alt]="'Portrait of ' + teacher.name" loading="lazy" /><span>{{ teacher.initials }}</span></div>
            <div class="faculty-meta"><div><h2>{{ teacher.name }}</h2><p>{{ teacher.role }}</p></div><span class="faculty-symbol" aria-hidden="true">↗</span></div>
            <p class="faculty-bio">{{ teacher.bio }}</p>
          </article>
        }
      </div>
    </section>
    <section class="faculty-note">
      <span class="eyebrow eyebrow-light">A NOTE FROM OUR HEAD OF SCHOOL</span>
      <p>“The most important thing we teach is that learning belongs to everyone. Our staff lead by listening first.”</p>
      <span>— Ananya Mehra, Head of School</span>
    </section>
    <section class="visit-banner">
      <div><span class="eyebrow">COME MEET THE TEAM</span><h2>Some things are better <em>in person.</em></h2></div>
      <a class="button button-dark" routerLink="/contact">Meet our community <span aria-hidden="true">↗</span></a>
      <span class="visit-star" aria-hidden="true">✳</span>
    </section>
  `,
})
export class FacultyComponent {
  readonly faculty = [
    { name: 'Ananya Mehra', role: 'Head of School · Humanities', initials: 'AM', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80', bio: 'A lifelong reader and listener who believes every good school starts with a good conversation.' },
    { name: 'Rohan Kapoor', role: 'Science · Maker Lab', initials: 'RK', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80', bio: 'Makes science tangible, messy, and fun. His favourite classroom question is “what happens if…?”' },
    { name: 'Maya Thomas', role: 'Visual Arts · Design', initials: 'MT', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=80', bio: 'Helps young artists find their voice, experiment freely, and see beauty in surprising places.' },
    { name: 'Kabir Sethi', role: 'Mathematics · Grades 6–8', initials: 'KS', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80', bio: 'Turns big numbers into approachable puzzles, and always has one more riddle to share.' },
    { name: 'Leela Iyer', role: 'Languages · Library', initials: 'LI', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80', bio: 'A storyteller at heart who makes room for every student to find the words that feel like theirs.' },
    { name: 'Arjun Rao', role: 'Physical Education · Wellbeing', initials: 'AR', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80', bio: 'Knows that confidence grows one small win at a time—on the field and well beyond it.' },
  ];
}
