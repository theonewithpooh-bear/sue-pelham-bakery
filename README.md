# S. Pelham — home baking, on Greenwich Mean Time

A one-page site for **Sue Pelham**, a fictional 78-year-old home baker on the Felbridge
edge of East Grinstead (RH19), built as an *anti-slop* exercise: the goal was a design
**unguessable until you know what it's for, and obvious once you do** — nothing you could
have predicted from the word "bakery."

**Live:** deployed on Vercel. **Local:** `python3 -m http.server 5001` then open
<http://localhost:5001>. Pure static — `index.html` + `styles.css` + `script.js` +
`images/`. **No backend**, because the whole point is that orders are landline-only.

---

## The idea

It isn't a menu. It's a **live Greenwich Mean Time clock and a baking-day timetable** that
knows the real time and weekday and changes state accordingly:

- **Tuesday / Friday, oven hours** → *"The oven's on. Phone before it's gone."*
- **Tue / Fri afternoon** → *"It's out on the porch now."* → evening → *"today's gone, love."*
- **Any other day** → *"Cold oven today. Next bake: …. Phone the night before."*

It keeps **true GMT all year and pointedly ignores British Summer Time** — Sue's standing
joke is that everything is *"baked on Greenwich Mean Time, the only time that matters,"*
because the Prime Meridian (longitude 0°) runs straight through East Grinstead, a few
hundred yards west of her kitchen. In summer the site tells you it's an hour behind your
phone, on purpose.

Other details pulled from the subject, not the category:

- The "menu" is listed by **oven-time and shelf position**, with a recurring
  **"¼ turn · +18 min"** marker — because a 1974 New World gas cooker whose top-left runs
  hot governs the baking, not a recipe book.
- The only call to action is the **01342 landline**. There is no cart, no form, no basket.
- The six photographs are used **exactly as shot** — amateur, badly lit, date-stamped —
  because that honesty is the point.
- Click the six dots by the clock to hear the **Greenwich Time Signal** pips.

## The working (the anti-slop directive)

**Banned defaults:** the warm-cream "Homemade with Love" hero with a 3-card cake grid and a
basket icon (low-status slop) *and* the tasteful editorial version — bone-white, giant
serif, sage-and-clay, slow fades (high-status slop). Both are guessable from "bakery."

**Three organising metaphors considered:** (A) the 0° meridian as the page's spine;
(B) the baking day on a live GMT clock; (C) the Silvine order book as the whole site.
C was the tamest — it collapses into the homely-rustic lookup — so it was demoted to a
faint background texture. The build is **B, spined by A**.

**Self-tests:**
- *Greyscale test* — strip all colour and the fonts and it still reads as this bakery and
  no other (the live clock, the two-day timetable, the porch, the landline). **Pass.**
- *Swap test* — transplant it onto a tax accountant or a children's dentist and it shatters
  (none of them has an oven that runs hot top-left or a "gone by dark"). **Pass.**

---

The phone number on the page (`01342 000 000`) is an illustrative placeholder — Sue is a
portrait, not a working line. `01342` is genuinely East Grinstead's dialling code.
