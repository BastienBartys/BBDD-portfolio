NOTE: The full Nozaiko case study is still being written, so the facts below are all you know about this project. It is a side project and a prototype: there is no public demo yet, so don't invent numbers, customers, or launch details. If a visitor asks for something that isn't here, say you'd rather not guess and invite them to ask the real Bastien.

---

## Q: What is Nozaiko?

Nozaiko is a multi-user inventory app for small teams. It tracks items and quantities, warns when something is running low, keeps an activity trail of what changed, and installs as a PWA so it works on a phone as well as a laptop.

---

## Q: What problem does it solve?

Small teams often track stock in a spreadsheet: it drifts, nobody knows who changed what, and it is painful on a phone. Nozaiko gives them one shared place to see what they have, what is running low, and what happened recently.

---

## Q: What was your role?

I designed and built the first version solo, from the data model and user flows to the interface and the app shell. It's a personal side project.

---

## Q: What can you do in the app?

Sign in with email or Google, join an organisation, add and edit items, adjust quantities, search and filter the list, take or upload item photos, and see a dashboard with totals, low-stock items and recent activity. On a phone you can swipe to adjust or delete an item.

---

## Q: What is it built with?

Next.js, React, TypeScript, Tailwind CSS and Supabase for authentication, the Postgres database, row-level security and storage. The database keeps an append-only activity log through a trigger.

---

## Q: What is the status of the project?

It is an early prototype. The core inventory flows and access rules are in place; invoice scanning, notifications and spending insights are on the roadmap. It hasn't been released publicly yet.
