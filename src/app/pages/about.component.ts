import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
    <section class="page-hero about-hero">
      <div class="page-hero-copy">
        <span class="eyebrow eyebrow-light">A SCHOOL WITH ROOM TO GROW</span>
        <h1>Learning for the<br /><em>whole person.</em></h1>
        <p>Brightwood is a welcoming, independent school where strong foundations and open minds go hand in hand.</p>
      </div>
      <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1700&q=80" alt="A teacher guiding students through a classroom activity" />
      <span class="hero-caption"><span>EST. 2008</span><span>Rooted in New Delhi, open to the world.</span></span>
    </section>
    <section class="about-intro section-wrap">
      <span class="eyebrow">OUR STORY</span>
      <div><h2>We believe the best learning happens when you feel <em>you belong.</em></h2>
        <p class="body-copy">Brightwood began with a simple idea: children do their best learning when they feel safe enough to be curious, brave enough to make mistakes, and supported enough to try again. That idea still shapes every school day.</p>
      </div>
    </section>
    <section class="values-section">
      <div class="section-wrap">
        <div class="section-heading"><div><span class="eyebrow">WHAT WE BELIEVE</span><h2>Small things make a <em>big difference.</em></h2></div></div>
        <div class="values-grid">
          @for (value of values; track value.number) {
            <article class="value-card">
              <span>{{ value.number }} <span aria-hidden="true">{{ value.icon }}</span></span>
              <h3>{{ value.title }}</h3><p>{{ value.copy }}</p>
            </article>
          }
        </div>
      </div>
    </section>
    <section class="about-quote section-wrap">
      <span class="quote-mark" aria-hidden="true">“</span>
      <blockquote>Our job isn’t to fill a pail, but to light a fire—and give every learner the tools to keep it burning.</blockquote>
      <span class="note-credit">THE BRIGHTWOOD PROMISE</span>
    </section>
    <section class="visit-banner">
      <div><span class="eyebrow">SEE IT FOR YOURSELF</span><h2>There’s a place for you <em>here.</em></h2></div>
      <a class="button button-dark" routerLink="/contact">Plan your visit <span aria-hidden="true">↗</span></a>
      <span class="visit-star" aria-hidden="true">✳</span>
    </section>
  `,
})
export class AboutComponent {
  readonly values = [
    { number: '01', icon: '✳', title: 'Curiosity over perfection', copy: 'We celebrate good questions and the courage to follow them, wherever they lead.' },
    { number: '02', icon: '♡', title: 'Belonging before anything', copy: 'Every voice matters. We build a community where every student can show up as themselves.' },
    { number: '03', icon: '↗', title: 'Brave enough to try', copy: 'Mistakes are part of the work. We make space to reflect, adjust, and begin again.' },
  ];
}
