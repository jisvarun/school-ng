import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatCardComponent } from '../shared/stat-card.component';

@Component({
  imports: [RouterLink, StatCardComponent],
  template: `
    <section class="hero">
      <img
        class="hero-image"
        src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2200&q=85"
        alt="Students learning together in a bright classroom"
        fetchpriority="high"
      />
      <div class="hero-shade"></div>
      <div class="hero-content">
        <span class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span> A school for what’s next</span>
        <h1>Big questions.<br /><em>Bright futures.</em></h1>
        <p>We help young people find their spark, follow their curiosity, and make a difference in the world.</p>
        <div class="hero-actions">
          <a class="button button-lime" routerLink="/about">Get to know us <span aria-hidden="true">↗</span></a>
          <a class="text-link text-link-light" routerLink="/contact">Come visit <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="hero-caption"><span>01 / 04</span><span>Learning looks different here.</span></div>
      <a class="scroll-cue" href="#welcome" aria-label="Scroll to explore"><span></span> SCROLL TO EXPLORE</a>
    </section>

    <section class="welcome section-wrap" id="welcome">
      <div class="welcome-copy">
        <span class="eyebrow">WELCOME TO BRIGHTWOOD</span>
        <h2>School should feel like <em>possibility.</em></h2>
        <p class="body-copy">A good question can change everything. At Brightwood, we make room for the questions, ideas, and happy accidents that help every student become their own kind of brilliant.</p>
        <a class="text-link" routerLink="/about">A little more about us <span aria-hidden="true">→</span></a>
      </div>
      <div class="welcome-note">
        <span class="note-sun" aria-hidden="true">✳</span>
        <p>“I can be curious here. I can try, get it wrong, and try again.”</p>
        <span class="note-credit">A note we hear from our students</span>
      </div>
    </section>

    <section class="numbers-band" aria-label="Brightwood at a glance">
      @for (stat of stats; track stat.label) {
        <app-stat-card [value]="stat.value" [label]="stat.label" />
      }
    </section>

    <section class="experience section-wrap">
      <div class="section-heading">
        <div><span class="eyebrow">THE BRIGHTWOOD WAY</span><h2>More than a <em>classroom.</em></h2></div>
        <a class="text-link" routerLink="/about">Explore our approach <span aria-hidden="true">→</span></a>
      </div>
      <div class="experience-grid">
        @for (pillar of pillars; track pillar.number) {
          <article class="pillar-card" [class.pillar-highlight]="pillar.highlight">
            <span class="pillar-number">{{ pillar.number }}</span>
            <span class="pillar-icon" aria-hidden="true">{{ pillar.icon }}</span>
            <h3>{{ pillar.title }}</h3>
            <p>{{ pillar.copy }}</p>
            <a [routerLink]="pillar.link" [attr.aria-label]="'Explore ' + pillar.title">↗</a>
          </article>
        }
      </div>
    </section>

    <section class="home-story">
      <div class="story-image">
        <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80" alt="A student enjoying a creative classroom activity" loading="lazy" />
      </div>
      <div class="story-copy">
        <span class="eyebrow eyebrow-light">ROOM TO GROW</span>
        <h2>Every student has a <em>starting point.</em></h2>
        <p>Our teachers notice the little things: the sketch in the margin, the thoughtful question, the quiet confidence growing day by day. That’s where meaningful learning begins.</p>
        <a class="button button-outline" routerLink="/faculty">Meet the people who make it happen <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section class="visit-banner">
      <div><span class="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Come as you are.<br /><em>Leave a little more you.</em></h2></div>
      <a class="button button-dark" routerLink="/contact">Let’s plan a visit <span aria-hidden="true">↗</span></a>
      <span class="visit-star" aria-hidden="true">✳</span>
    </section>
  `,
})
export class HomeComponent {
  readonly stats = [
    { value: '24', label: 'students per class' },
    { value: '18', label: 'years of big ideas' },
    { value: '1:1', label: 'care, always' },
    { value: '100%', label: 'room to be you' },
  ];

  readonly pillars = [
    { number: '01', icon: '✳', title: 'Curiosity leads', copy: 'Projects, questions, and hands-on discovery turn “what if?” into “look what I made.”', link: '/about', highlight: false },
    { number: '02', icon: '↗', title: 'People come first', copy: 'Small classes and caring teachers make sure every learner feels known and supported.', link: '/faculty', highlight: true },
    { number: '03', icon: '◉', title: 'The world is our classroom', copy: 'From the garden to the city, learning connects to the places and people around us.', link: '/about', highlight: false },
  ];
}
