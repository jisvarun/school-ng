import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  template: `
    <div class="number-item">
      <strong>{{ value() }}</strong>
      <span>{{ label() }}</span>
    </div>
  `,
})
export class StatCardComponent {
  readonly value = input.required<string>();
  readonly label = input.required<string>();
}
