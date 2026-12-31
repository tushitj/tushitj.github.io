# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, weighted equally:

- **Engineering leaders** (Directors and VPs, often at big tech) judging whether Tushit could run a larger org.
- **Recruiters and hiring panels** reading quickly for scope, results, and a resume.
- **Peers and engineers** who come for the projects and the home lab: craft first, career second.

They arrive from a link (a resume, LinkedIn, an intro, a shared note), usually with a few minutes and a specific question in mind.

## Product Purpose

tushitj.github.io is Tushit Jain's personal site and public record: who Tushit is (an engineering manager at Toast, Los Angeles), what Tushit has led and shipped, how Tushit works, and what Tushit is learning and building. Success means a visitor leaves remembering Tushit and able to say concretely what Tushit has done. The site carries **no call to action**: no hiring pitch and no "open to roles" banner. The resume and contact links are there for anyone who wants them, but nothing pushes them.

## Positioning

A manager who still builds. Team leadership results (team grown from 2 to 8, signage re-architected after an acquisition) sit next to hands-on technical work: platforms at work, and apps made with AI for home, like CarPort and OpenBite.

## Operating Context

- A single static page (`index.html` + `css/site.css`), no build step, served by GitHub Pages from `main`. Visitors read it on desktop (check about 1600px wide, not only 1280) and on phones.
- It follows the visitor's light or dark system setting, and has to print cleanly.

## Capabilities and Constraints

- Sections: How I work, Career, Apps, Try my job (a three-question code review game in `js/home.js`), Life. The page is about the person first; apps come after.
- Apps shows four at most. Each is a card without a link, because the repos and demos are private; to add one, copy a card. Each card's last line says the year and what the app has been tested on. A card's picture comes from the app itself with made-up data (5:4 WebP in `assets/img/apps/`), and a card without one goes last.
- The home server gets one line in Life: no hostnames, IPs, or anything from the private `home-server` repo.
- Undecided: whether to add a downloadable resume PDF, and whether projects get their own pages or demos.

## Brand Commitments

- Name: Tushit Jain. Tone: plain, first person, specific; no jokes or gimmicks in the copy.
- **Content rule:** Claude drafts project write-ups and notes from Tushit's rough notes. Nothing is published until Tushit has edited and approved it. Never add a number, result, or claim that isn't in Tushit's own material or on the resume.

## Evidence on Hand

- The Career section in `index.html` (roles from 2015 to today, metrics, education) is the source of truth for numbers.
- App descriptions come from the OpenBite README and, for CarPort, House Detective and Family Closet, from the apps themselves. The "How I work" lines were confirmed by Tushit on Dec 27, 2026.
- There are no case studies, testimonials, or press. Don't invent any.

## Product Principles

1. **Leave a clear impression.** A visitor should remember specific things Tushit did. Making them act is not the goal.
2. **Every claim has a source.** Every number and result traces back to Tushit or the resume.
3. **Serve the skimmer and the reader.** A leader or recruiter gets the picture in under a minute. A peer can go deep in the projects and home lab.
4. **Show the builder.** Real work and real learning outweigh self-description.

## Accessibility & Inclusion

No specific standard was given. The site follows WCAG 2.2 AA as the baseline, and the resume page has to stay usable when printed.
