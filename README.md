# Brightwood Academy — Angular learning project

A responsive school website built with Angular 22 and Tailwind CSS 4. The app is designed as a hands-on Angular study project: follow the routes, components, templates, services, and reactive form while exploring the browser dev tools.

## Run the project

```bash
npm install
npm start
```

Open `http://localhost:4200`. The app uses Angular's development server and reloads when source files change.

```bash
npm run build       # Production build
npm test            # Unit tests
ng serve            # Same as npm start
```

## Pages and Angular concepts

| Page | Route | Concepts to explore |
| --- | --- | --- |
| Home | `/` | Standalone components, signal inputs, template control flow (`@for`), property/class bindings, `RouterLink` |
| About | `/about` | Reusable template patterns, data-driven lists, responsive layouts |
| Faculty | `/faculty` | Typed component data, list rendering, image bindings |
| News | `/news` | `HttpClient`, dependency injection, RxJS, signals, loading/empty/error states |
| Contact | `/contact` | Reactive forms, validators, form state, submit spinner, local persistence |
| Submissions | `/submissions` | Shared service state, LocalStorage, date pipe, delete/clear actions |

Other useful examples:

- `src/app/app.routes.ts` — lazy-loaded standalone routes and page titles.
- `src/app/app.config.ts` — router, HTTP client, and hydration providers.
- `src/app/shared/` — shared header, footer, reusable signal-input stat card, and first-load preloader.
- `src/app/data/` — injectable news and contact-submission services.
- `src/styles.css` — Tailwind entry point, design tokens, and responsive site styles.

## Free news API

The journal requests public stories from the no-key [Hacker News Algolia Search API](https://hn.algolia.com/api). Search for a topic on `/news`; opening a result takes you to its original site. The API is community news, not an official school-news feed, and needs an internet connection.

## Contact form storage

Submissions are stored in this browser under the `brightwood-contact-submissions` LocalStorage key. They are not sent to a server and are not shared across browsers or devices. Use the **Contact submissions** link in the footer to inspect or remove saved messages.

## Angular CLI commands

Run commands from the project root. Angular CLI commands are available through `npx ng` or the installed `ng` command.

```bash
# See all commands and options
ng help
ng generate --help

# Generate standalone building blocks
ng generate component pages/example-page --standalone --skip-tests
ng generate service data/example
ng generate interface data/example
ng generate pipe shared/example --standalone
ng generate directive shared/example --standalone

# Generate a route guard (CLI asks which guard type to create)
ng generate guard guards/example

# Run the app, tests, and production build
ng serve
ng test
ng build
```

For short forms, `ng g c`, `ng g s`, `ng g i`, `ng g p`, `ng g d`, and `ng g g` correspond to component, service, interface, pipe, directive, and guard.
