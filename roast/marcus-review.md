# Marcus Tan — Product Designer Review

**Role:** Product designer, 9 years. Currently at a Series B fintech. I spend every day looking at what makes interfaces convert and what makes them collapse.

---

## Summary

The design is genuinely good — better than 90% of consultant sites I see. Thoughtful type pairing, real restraint in the palette, nice detail in the service card hover states. But there are specific implementation issues that will hurt on production, and one section that's broken by design.

---

## What's working

- **Typography pairing is strong.** Cormorant Garamond + DM Sans is an unusual but correct choice for this context. The weight contrast between headline and body creates real hierarchy.
- **The services grid hover is elegant.** The gold left-border reveal via `scaleY` is exactly the right level of subtlety for this audience.
- **Section rhythm is consistent.** The alternating cream / white backgrounds create implied boundaries without heavy dividers.
- **The grain overlay is a nice touch.** `opacity: 0.28` is subtle enough not to degrade readability but adds depth.

---

## Issues

### P0 — Testimonials section at launch

The testimonials section renders three fully-styled cards with placeholder text. There is no `display: none` or conditional logic. **This ships as broken content.** Either the section needs real quotes or it needs to not exist on launch day. Styled placeholders in production are worse than a missing section.

### P0 — Form submits nowhere

The contact form has a fake submit handler that shows a success message but sends no data anywhere. The form data is completely lost. Before going live, this needs either:
- A backend endpoint
- A `mailto:` fallback (not ideal but functional)
- A form service (Formspree, Netlify Forms, etc.)

There's no indication in the code that this is intentional or being tracked. If someone fills out the form today and clicks Send, Ekta never hears from them. That's a launch blocker.

### P1 — No photo / visual anchor in About

The About section has a sticky stats sidebar and a text column. It works typographically but the page has zero photography. For a personal consulting brand, the absence of a face creates a trust deficit that good design can't fully compensate for. The stats sidebar feels like it's standing in for an image without quite filling that function.

### P1 — Hero takes full viewport, CTA is below the fold on laptop

On a 1280×800 viewport (common laptop), the H1 + subheadline + CTAs occupy the full hero. The "Book a Call" button lands at exactly the fold on some screen sizes — or just below it. The `calc(var(--pad-y) + 3rem)` top padding on `.hero-inner` is generous. On smaller laptops, the top padding pushes content down. Consider tightening the hero top padding by 1–1.5rem on viewports under 900px.

### P1 — About stats sidebar sticky behavior breaks on scroll past section

`.about-stats` has `position: sticky; top: 7rem`. On long viewports, as you scroll past the about section, the sidebar stats stick to the viewport and then abruptly disappear at the section boundary. This is a known sticky + grid interaction issue. The stats sidebar is only 3 numbers — there's no content reason for it to be sticky. Remove sticky, let it scroll normally, it's cleaner.

### P1 — Mobile: hero headline at `clamp(2.8rem, 11vw, 4rem)` is too large at 380px

At 380px viewport width, 11vw = 41.8px ≈ 2.6rem. The headline "Lending ops / that don't leak— / from day one." is 3 lines. At this size each line is very long and the em-dash on line 2 may orphan to a 4th line on certain devices. Test this on a real device.

### P1 — Contact form: no client-side validation feedback

The form has `novalidate` on the `<form>` element but no custom validation messages. If a user submits without filling required fields, the native browser validation is suppressed and there's no custom feedback either — the fake success message may fire. This needs: either remove `novalidate` (use native validation) or add explicit validation before the success branch.

### P2 — Nav: logo SVG width not capped on very wide viewports

The inline SVG in the nav has `height="36"` but no `max-width`. On very wide screens the logo SVG may stretch unexpectedly depending on browser SVG sizing behaviour. Add `max-width: 200px` or equivalent.

### P2 — Seven service cards creates excessive scroll depth on mobile

On mobile, all 7 cards are single-column. The section from heading to section end is roughly 280vh on a 375px screen. That's a lot of scrolling through dense content with no navigation anchor inside the section. Consider an accordion or collapsed state for mobile.

### P2 — The `SCF` background mark in the hero

`SCF` means nothing to a visitor who doesn't already know the domain. The faint background text is a common editorial device and the opacity (0.035) is fine visually. But if you're going to use it, it should be something with more brand resonance — the initials "ES" or just a geometric mark. "SCF" as a watermark is insider vocabulary doing decorative work.

### P2 — CTA band: LinkedIn CTA alongside "Book a Call" dilutes the primary action

Two equal-weight CTAs in the nav AND in the CTA band means the primary action ("Book a Call") competes with the LinkedIn link. LinkedIn is a passive action — following someone, not engaging them. In a high-intent section like the dark CTA band, the LinkedIn button should either be removed or visually demoted to a text link, not a ghost button.

### P2 — Scroll reveal threshold too aggressive on mobile

`rootMargin: '0px 0px -60px 0px'` means elements need to be 60px above the viewport bottom to trigger. On mobile where viewport height is small and fingers are fast, users can scroll faster than the observer fires, causing visible elements to stay hidden briefly. Reduce to `-30px` on mobile or remove the rootMargin adjustment entirely.

---

## Load time note

Two Google Font families with multiple weights (`ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500` for Cormorant — 7 variants) will add ~300–500ms on first load. This is acceptable but worth auditing: how many of these font weights are actually used? A quick grep suggests only 300, 400, and italic 300/400 are in use. Trimming unused weights would save meaningful bytes.

---

*Marcus Tan, Product Designer*
