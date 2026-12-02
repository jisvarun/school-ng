import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-site-footer',
  template: `
    <footer class="site-footer">
      <div class="footer-main">
        <div>
          <a class="brand footer-brand" routerLink="/">
            <span class="brand-mark">B</span>
            <span class="brand-name">brightwood<span>ACADEMY</span></span>
          </a>
          <p>Curious minds. Kind hearts.<br />A brighter world.</p>
        </div>
        <div class="footer-address">
          <span class="eyebrow">FIND US</span>
          <p>42, Green Park Road<br />New Delhi, India 110016</p>
          <a href="mailto:hello@brightwood.edu">hello&#64;brightwood.edu</a>
        </div>
        <div class="footer-links">
          <span class="eyebrow">EXPLORE</span>
          <a routerLink="/about">Our story</a>
          <a routerLink="/faculty">Our people</a>
          <a routerLink="/news">Campus journal</a>
          <a routerLink="/submissions">Contact submissions</a>
        </div>
        <a class="footer-top" href="#" aria-label="Back to top">↑</a>
      </div>
      <div class="footer-bottom">
        <span>© {{ currentYear }} Brightwood Academy</span>
        <span>Made for curious minds.</span>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {
  readonly currentYear = new Date().getFullYear();
}
