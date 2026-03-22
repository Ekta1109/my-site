# Panel Discussion — Ekta Sinha Site Review

**Participants:** Shreya Iyer (Brand), Marcus Tan (Design), Ankit Verma (Growth), Meera Nambiar (Customer), Rohit Kapoor (Investor)

---

## Opening: Areas of consensus

**Shreya:** Before we argue, let's state what everyone agrees on. The design is doing real work. We all gave it credit. For a first consultant site, this is unusually polished — the palette, typography, the specific hover states on service cards. None of us dismissed it on aesthetics.

**Rohit:** Agreed. But design is table stakes for fintech credibility now. The substance is where she needs work.

**Meera:** I want to say — as the person who is actually supposed to be converting here — the About section worked on me. The 6pm disbursement line is real. I've been there. That's the sentence that made me want to keep reading.

**Ankit:** And that's my main frustration. The writing peaks in About and then dilutes. By the time you hit the CTA band, you're getting the same message you already got, with less specificity.

---

## The testimony problem: everyone agrees, let's close it

**Rohit:** I'll say it plainly: the placeholder testimonials section is a launch blocker. Three empty quote cards with "Placeholder" text is not a design decision, it's unfinished work. It actively signals that she has no clients willing to vouch for her.

**Shreya:** Hard agree. And I'd add: a section heading that says "What clients say" followed by nothing is worse than no section at all. It tells the wrong story.

**Meera:** It made me pause. I was basically convinced after the About section, and then I hit those three grey boxes and I thought: *wait, is this person just starting out?*

**Marcus:** From a technical standpoint, it's also the only obvious unfinished content on the page. Everything else is real. These three cards look like she forgot to fill them in.

**Ankit:** Remove the section. Full stop. If she gets one real quote from anyone who has worked with her — even a colleague who's seen her work, framed correctly — add it back. But nothing is better than placeholder.

**Consensus: Remove testimonials section before launch.**

---

## The form problem: is this a launch blocker?

**Marcus:** The form submits nowhere. JavaScript catches the submit event and shows a success message, but the data is lost. Nobody is receiving those form submissions.

**Ankit:** That's P0 for me. If someone reads the whole site, gets convinced, fills out the form with their contact details and ops challenge, and then hears nothing — that's the worst possible outcome. Worse than them not contacting at all. They'll think she's flaky or that the site is broken.

**Rohit:** What's the fix?

**Marcus:** Simplest fix is a free form service — Formspree, Netlify Forms, Getform. Drop in one line, form starts emailing to her. Fifteen minutes of work.

**Ankit:** Or wire "Book a Call" to a Calendly link. That's even better from a conversion standpoint — a scheduled call has a much higher commitment signal than an async form.

**Consensus: Form must be wired before launch. This is P0.**

---

## The LinkedIn leak: design vs. growth debate

**Ankit:** The LinkedIn button in the hero is a conversion leak. You have someone on the page, they're reading, they're interested — and you give them an exit. They click LinkedIn, they're gone. You've lost them.

**Shreya:** I partially disagree. LinkedIn for a consultant is part of the trust signal. If you make someone dig for the LinkedIn profile, that's friction too. But the placement is wrong — not the presence.

**Ankit:** Move it to the footer. Or the contact section. The hero should have one CTA: Book a Call.

**Meera:** I used the LinkedIn link to verify her. I wanted to see that she's real, that she actually works at LoanFrame, that her tenure matches what she says. It's part of the trust chain.

**Rohit:** This is Meera's point exactly. The LinkedIn link functions as verification, not just social. But Ankit is right that the *hero* is the wrong place for it. Put it in the contact details alongside the email. Let the hero have a single CTA.

**Consensus: Remove LinkedIn from hero. Add it prominently in contact section (it's already there). One CTA in the hero.**

---

## The employment overlap: is this a real problem?

**Rohit:** She's employed full-time at LoanFrame. The site doesn't address this. Serious clients will wonder: does her employer know? Is there a conflict of interest? Is she available?

**Shreya:** I didn't flag this in my review but I should have. For a brand perspective, the "currently employed at LoanFrame" line in the About section is doing double duty — it's a credibility signal (she's active, not retired) but it also creates the question Rohit is raising.

**Meera:** I noticed it. I didn't ask the question out loud in my review but I did think it. How does consulting work alongside a full-time job? Does LoanFrame know? Are the hours realistic?

**Ankit:** Does this need to be addressed on the site, or is it a conversation for the first call?

**Rohit:** It needs at least a sentence. Not a legal disclaimer. Just one line in the About section that says: "I take on a select number of consulting engagements alongside my role at LoanFrame." That sentence closes the question for 80% of people who would otherwise wonder.

**Shreya:** It also frames the scarcity correctly. "Select number of engagements" implies she's not desperate for work — she's choosing her clients. That's a better position for a consultant to be in.

**Consensus: Add one sentence to About section addressing consulting availability. Turns a credibility gap into a positioning asset.**

---

## Services: too many, or restructure?

**Shreya:** Seven services with identical structure. By service 4, I was skimming. The visual grammar doesn't help me understand which service is the entry point, which is the main thing she does, which is the add-on.

**Ankit:** The real problem is that there's no self-selection mechanism. I don't know which service is for me without reading all seven. Add a "Who this is for" line — even just a one-liner — under each service title.

**Meera:** Or group them. "If you're building from scratch" vs. "If you're fixing what's broken." Two buckets, the services fall into one or the other.

**Marcus:** Structurally, on mobile this section is brutal. Seven cards, single column, it's 280 viewport heights of dense text. Consider an accordion pattern on mobile.

**Rohit:** I'd advocate for cutting it to 5 services maximum. Services 3 and 5 (Ops Process Design and Operations Roadmap) overlap significantly in description. They could be one thing.

**Shreya:** I'd keep all 7 but give the most important one visual priority — larger card, different treatment, a "most popular" or "start here" label.

**Consensus (split):** At minimum, add a one-liner clarifying who each service is for. Reduce the services to 5 (Rohit, Ankit) or keep 7 with a visual hierarchy change (Shreya, Marcus). Accordion on mobile (Marcus, unanimous).

---

## The pricing signal: to include or not

**Rohit:** No pricing signal means I can't advocate for this engagement internally before the first call.

**Ankit:** But pricing on the page anchors you. If you say ₹3–8L and the client has a ₹12L budget, you've left money on the table.

**Shreya:** The right middle ground is engagement model, not price. "I work in three formats: a 2-week ops audit, a 3-month implementation engagement, or an ongoing advisory retainer." That tells the client how to think about budget without naming a number.

**Meera:** Yes. That's what I wanted. Not a price — just: what does an engagement look like? How long? What form does it take? I had no mental model for this after reading the site.

**Consensus: Add a simple engagement model description. Not pricing. Just: what does working together actually look like?**

---

## The photo question

**Shreya:** No photo on a consulting site is a choice. Intentional minimalism or oversight?

**Meera:** I noticed the absence. For a personal consulting practice, the face matters. It's the person I'm trusting, not a firm.

**Marcus:** The design would need to accommodate it — you can't just drop a LinkedIn headshot into the current layout. But a properly shot portrait in the About section, placed where the stats sidebar currently sits, would be stronger than those three numbers.

**Rohit:** Agree. The "9 / 0 / SCF" stats sidebar is thin. A face is stronger credibility than a stat.

**Ankit:** If she adds a photo, it should be professional — not a selfie, not a conference photo. Editorial quality, matching the site's aesthetic.

**Consensus: Add a professional photo in the About section when one is available. Not urgent for launch but should be planned.**

---

## Summary of highest-impact changes

In order of panel agreement:

1. **Remove placeholder testimonials** — 5/5 agreement, launch blocker
2. **Wire the contact form** to an actual email endpoint — 5/5 agreement, launch blocker
3. **Remove LinkedIn from hero** — 4/5 agreement, one CTA in the hero
4. **Address employment overlap** in About section — 4/5 agreement
5. **Add engagement model description** — 4/5 agreement
6. **Mobile accordion for services** — 3/5 agreement
7. **Add a professional photo** — 3/5 agreement, not launch-blocking

---

*Panel convened and moderated by the review process.*
