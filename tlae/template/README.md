# TLAE poster system (Thinking Like an Aspiring Economist)

TLAE keeps ONE series look (navy night sky, Himalayan ridge, rising steps in the logo's colours, Archivo Black + Work Sans) so people recognise it across sessions. Only the speaker details change.

Each session folder `posts/tlae/<yyyy-mm-dd>-<speaker>/` holds:
- `content.js`: `when` (date and the four time zones; defaults to the first package's 19 Mar 2027 slot), speaker name, role, talk title, optional `photo.jpg`, and the five slides (savedate, speaker, journey, today, thanks). Thanks takes `takeaways: [...]` after the session.
- `schedule.md`: every step with its date, counted back from the session.
- `emails/`: the emails in order, with the send date at the top of each.
- `caption-N-*.txt`, `registration-form.md`, `run-of-show.md`.

Render: `node posts/tlae/template/render.js posts/tlae/<folder>` (uses fonts and the original logo from ../aemm/template/assets). Look at every PNG before sending.

Optional per-slide keys: `top` (vertical position), `size` (save-the-date font size, default 118; use about 96 for long months like DECEMBER), `kicker` on the journey slide (default "One week to go").

## Classic look (TLAE 5 style, the one to post from Dec 2026)
`classic.html` + `classic-render.js` reproduce the TLAE 5 (Shisham Adhikari) poster: square cream poster, centred logo, "Presents", orange "THINKING LIKE AN ASPIRING ECONOMIST", rounded photo, name/Speaker/affiliation, date-time-platform row, blue email footer. Add a `classic` block to content.js (honorific, affiliation, date, time, timeNote, platform, slides: speaker/today/thanks) and run `node posts/tlae/template/classic-render.js <folder>`; output is classic-N-<type>.png. Use the speaker's photo as sent: crop only, no colour changes.
