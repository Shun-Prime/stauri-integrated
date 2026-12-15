# Stauri Integrated Services Limited

[Launch the demo](https://shun-prime.github.io/stauri-integrated/)

A React and TypeScript website for a marine and engineering contractor in Rivers State, Nigeria. Visitors can explore five service areas, review fabrication work and prepare an enquiry for the service they selected.

![Marine operations](marine-restored.webp)

## Run locally

Serve this folder with any static web server. To rebuild the checked-in JavaScript bundle from TypeScript, use Node 24 and run `npm install` followed by `npm run build`.

## Three paths to try

- **Services → Contact** carries the chosen service into the enquiry form. The form accepts only known service names from the URL.
- **Gallery** opens a 15-image lightbox. Use the arrow keys to browse, Tab to cycle through controls and Escape to return focus to the original thumbnail.
- **Contact** prepares a local preview. Use sample details. The demo has no email delivery or enquiry database.

## Implementation

[main.tsx](main.tsx) contains the page components, service catalogue and keyboard interactions. [styles.css](styles.css) handles responsive layouts.

This portfolio edition omits direct contact details and the company profile PDF. Brand imagery belongs to its respective owners.
