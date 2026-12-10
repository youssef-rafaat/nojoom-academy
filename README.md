# Nojoom Academy — أكاديمية نجوم

Arabic (RTL) marketing and enrollment site for a kids coding academy. Built as a single-page Angular 19 app with Tailwind CSS.

**Live:** https://nojoom-academy.vercel.app

## What it does

- Four learning tracks with age ranges, duration and price; picking a track scrolls straight into the enrollment form with that track pre-selected.
- Enrollment form with real validation: student name, age, track, guardian, mobile number and preferred time slot. The live summary updates as the form changes.
- Confirmation screen with a generated registration number and clear next steps.
- Interactive FAQ accordion.
- Dark / light theme that respects the system preference and remembers the choice.
- RTL layout, responsive from 320px up.

## Stack

| | |
|---|---|
| Framework | Angular 19 (standalone components, no NgModules) |
| Styling | Tailwind CSS 3 with a custom theme (`tailwind.config.js`) |
| Fonts | Cairo, loaded from Google Fonts |
| Build | `@angular-devkit/build-angular:application` |
| Deploy | Vercel (static) |

## Run it locally

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build to dist/browser
```

## Project layout

```
src/app/app.component.ts      page shell: hero, tracks, FAQ, footer
src/app/signup.component.ts   enrollment form, validation, confirmation
src/app/academy.service.ts    tracks, time slots and signup state
src/app/icon.component.ts     inline SVG icon set
```

## Notes

The enrollment is a front-end demo: the registration number is generated in the browser and nothing is sent to a server. The guardian mobile field validates Egyptian mobile formats.
