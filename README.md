# FLX: Felix Lego City International Airport

Static site for Cloudflare Pages. No build step.

## Repo map

```
flx-site/
├── index.html      Home: quick links, next departures, about
├── flights.html    Departures and arrivals, filter and search
├── checkin.html    Check-in counters and airlines
├── terminals.html  T1 concourses, T2, fast lanes
├── transit.html    Rail, shuttle and buses
├── parking.html    Parking booking and pass
├── info.html       Police, security, fire, Wi-Fi
├── styles.css      All styling, light and dark
├── app.js          Flight simulation, menu, parking form
└── README.md       This file
```

## What to edit

- Destinations: `DP` and `GSD` in `app.js`; other airlines: the `A` list
- Flight frequency and time windows: `schedule()` in `app.js` (times are Los Angeles time)
- Colors: the variables at the top of `styles.css`
- Header, menu and footer: repeated in every `.html` file

## Deploy (Cloudflare Pages)

Framework preset: none. Build command: empty. Output directory: the folder holding `index.html`.

Flights are simulated, and parking passes are not saved or checked for duplicates.
