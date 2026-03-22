# Prioritized Fix List — Ekta Sinha Site

**Reviewed by:** Shreya Iyer (Brand), Marcus Tan (Design), Ankit Verma (Growth), Meera Nambiar (Customer), Rohit Kapoor (Investor)
**Panel agreement noted per item.**

---

## P0 — Launch Blockers
*Do not go live without fixing these.*

---

### P0-1 · Remove the placeholder testimonials section
**Agreement: 5/5**

The three placeholder cards ("Placeholder — client testimonial to be added here. / Client Name / Title, Company") are actively damaging to credibility. Styled empty testimonial boxes tell visitors: *she has no clients who will vouch for her.*

**Action:** Comment out or delete the entire `<section class="testimonials">` block and the corresponding CSS. When real quotes are available, add the section back with real content. One strong real quote is worth more than a full section of placeholders.

**Files:** `index.html` lines 169–205, `styles.css` `.testimonials` block.

---

### P0-2 · Wire the contact form to a real endpoint
**Agreement: 5/5**

The form currently intercepts submit, shows a success message, and discards all data. Zero submissions are reaching Ekta. Anyone who fills this form today hears nothing.

**Options (simplest first):**
- **Formspree** (free tier): Replace `<form id="contactForm" novalidate>` with `<form action="https://formspree.io/f/YOUR_ID" method="POST">`. Remove the JS submit handler. Done.
- **Calendly / Cal.com**: Change the primary CTA from `href="#contact"` to a direct booking link. Highest-intent conversion — a booked call beats a form submission.
- **Netlify Forms**: If hosting on Netlify, add `netlify` attribute to the form element.

**Also fix:** The form has `novalidate` but no custom validation logic. Either remove `novalidate` (restore browser-native validation) or add JS validation that runs before showing the success state.

**Files:** `index.html` lines 254–278, JS block lines 338–348.

---

## P1 — Important
*Fix before or shortly after launch.*

---

### P1-1 · Remove LinkedIn button from hero, replace with single CTA
**Agreement: 4/5**

The hero has two CTAs of near-equal visual weight: "Book a Call" (primary) and "LinkedIn →" (ghost). The LinkedIn link exits the page. In the highest-intent zone of the site, every off-page link is a lost lead.

**Action:** Delete the `<a href="https://linkedin.com/in/ektasinha" class="btn btn-ghost">LinkedIn →</a>` from the hero. The LinkedIn link already exists in the contact section details — that's the right place for it.

**Result:** Hero has one CTA. Cleaner. Higher conversion.

**Files:** `index.html` line 70.

---

### P1-2 · Add one sentence addressing consulting availability
**Agreement: 4/5**

She's employed full-time at LoanFrame. The site presents her as a consultant. Serious clients silently wonder: Does her employer know? Is there a conflict? Are her hours realistic?

**Action:** Add one sentence to the last paragraph of the About section. Suggested copy (adapt to what's true):

> *I take on a select number of consulting engagements—scoped around my role at LoanFrame, in areas that don't overlap with the platform's direct services.*

This closes the question, frames her as selective (a positioning asset), and removes the unspoken friction.

**Files:** `index.html` around line 103.

---

### P1-3 · Add an engagement model description
**Agreement: 4/5**

After reading the whole site, a serious prospect doesn't know: What does working with her actually look like? A week? Three months? Do I get a report or a system? What's the form of the engagement?

**Action:** Add a short block to the Contact section (left column, below the body paragraph) — or to the Services section intro. 2–3 sentences:

> *I work in three formats: a structured 2-week ops audit to diagnose where the gaps are; a 3-month implementation engagement to build the system; or an ongoing advisory retainer for lender relationship and reporting support. Most engagements start with the audit.*

This does not require publishing pricing. It gives clients a mental model.

**Files:** `index.html` contact section, around line 233.

---

### P1-4 · Fix contact form validation
**Agreement: 4/5**

Form has `novalidate` attribute suppressing browser validation, but no custom validation. If a user hits Submit with empty required fields, the fake success message may fire and they believe their message was sent.

**Action:** Either:
a) Remove `novalidate` from the `<form>` element (simplest fix)
b) Or add validation in the JS submit handler: check that name, email, and message are non-empty before running the success branch

**Files:** `index.html` line 254, JS block lines 338–348.

---

### P1-5 · Fix sticky stats sidebar
**Agreement: 3/5 (Marcus + Ankit + Rohit)**

`.about-stats` has `position: sticky; top: 7rem`. On desktop, as users scroll past the About section, the sidebar stats pin to the screen and then jump when the section ends. The three stats are not long enough to justify sticky positioning — there's no scrolling content they need to accompany.

**Action:** In `styles.css`, remove `position: sticky; top: 7rem;` from `.about-stats`.

**Files:** `styles.css` lines 415–417.

---

### P1-6 · Mobile: add accordion behaviour to services section
**Agreement: 3/5 (Marcus + Ankit + Meera)**

Seven single-column cards on mobile = ~280vh of dense content with no navigation aid. Visitors scroll through the whole section or abandon.

**Action:** On mobile (≤640px), collapse each service card to show only the number + title, with the description + outcome expanding on tap. Implement with a `<details>`/`<summary>` HTML pattern (no JS required) or a JS toggle class.

**Files:** `index.html` service cards, `styles.css` mobile breakpoint.

---

## P2 — Nice to Have
*Quality improvements, not blockers.*

---

### P2-1 · Add a professional photograph to the About section
**Agreement: 3/5**

Personal consulting sells trust. The site has no face. A strong editorial portrait in the About section — placed where the stats sidebar currently sits, with stats moved below — would significantly increase the human warmth of the page. Not a LinkedIn headshot. Something shot specifically for this context.

**Timing:** Commission when viable. Don't hold the launch for this.

---

### P2-2 · Replace "SCF" hero background mark with "ES"
**Agreement: 2/5 (Marcus + Rohit)**

The faint watermark text in the hero reads "SCF." To a cold visitor unfamiliar with the domain, this is meaningless. If you're going to use a background mark, the initials "ES" or a geometric shape from the logo mark are stronger brand choices.

**Files:** `index.html` line 55.

---

### P2-3 · Trim Google Fonts to weights actually used
**Agreement: 2/5 (Marcus + Ankit)**

The current font import requests Cormorant Garamond at 7 weight variants (`ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500`). A grep of the CSS shows only 300, 400, and italic 300 are used. Loading 500, 600, and 1,400/1,500 italic adds ~150–200KB of font data that is never rendered.

**Action:** Change the Google Fonts link to:
```
family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:opsz,wght@9..40,300;9..40,400
```

**Files:** `index.html` line 10.

---

### P2-4 · Add a "Who this is for" line per service
**Agreement: 3/5 (Ankit + Meera + Shreya)**

Each service card currently describes what the service includes and what the outcome is. Neither tells me if I'm the right person to buy it. A one-line audience qualifier makes self-selection faster:

> *For:* Platforms onboarding their first NBFC or restructuring after rapid growth.

**Files:** `index.html` service cards.

---

### P2-5 · Reduce LinkedIn to text link in CTA band
**Agreement: 2/5 (Ankit + Rohit)**

In the dark CTA band, "Book a Call" (cream button) and "LinkedIn →" (ghost button) are the same visual weight. The LinkedIn button dilutes the primary action in the highest-intent zone of the page. Demote it to a text link or remove it from this section entirely.

**Files:** `index.html` line 220.

---

### P2-6 · Reduce scroll reveal rootMargin on mobile
**Agreement: 2/5 (Marcus + Ankit)**

`rootMargin: '0px 0px -60px 0px'` on the IntersectionObserver means elements must be 60px above the bottom edge before they reveal. On mobile with fast scrolling, elements can be visible but still hidden. Reduce to `-20px` or `0px` for mobile viewports.

**Files:** `index.html` JS block line 327.

---

## Summary table

| ID | Issue | Priority | Agreement | Effort |
|----|-------|----------|-----------|--------|
| P0-1 | Remove placeholder testimonials | P0 | 5/5 | Low |
| P0-2 | Wire contact form | P0 | 5/5 | Medium |
| P1-1 | Remove LinkedIn from hero | P1 | 4/5 | Low |
| P1-2 | Add employment/availability note | P1 | 4/5 | Low |
| P1-3 | Add engagement model description | P1 | 4/5 | Low |
| P1-4 | Fix form validation | P1 | 4/5 | Low |
| P1-5 | Remove sticky from stats sidebar | P1 | 3/5 | Low |
| P1-6 | Mobile accordion for services | P1 | 3/5 | Medium |
| P2-1 | Add professional photo | P2 | 3/5 | High |
| P2-2 | Replace SCF watermark with ES | P2 | 2/5 | Low |
| P2-3 | Trim Google Fonts weights | P2 | 2/5 | Low |
| P2-4 | Add "who this is for" per service | P2 | 3/5 | Low |
| P2-5 | Demote LinkedIn in CTA band | P2 | 2/5 | Low |
| P2-6 | Reduce scroll reveal rootMargin | P2 | 2/5 | Low |

---

**Net verdict from the panel:** The site is 80% there. The design earns trust that the content needs to back up. Two P0 fixes (testimonials, form) plus four P1 fixes (LinkedIn in hero, employment note, engagement model, validation) and this is a site worth putting in front of serious clients.

The bones are strong. Fix the gaps.
