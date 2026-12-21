# Prompt for Google Stitch: new UI for an anonymous corruption reporting website

Copy everything below the line into Stitch. Replace [PRODUCT NAME] once the name is chosen (shortlist: Sunwai, Jan Dwar, Khula Khata, Pardarshi, Saakshi).

---

Design a mobile-first, accessible web app UI called [PRODUCT NAME]. It lets people in India anonymously report corruption at public offices (police, municipal, revenue, transport, health, education, utilities, courts), and publishes reviewed reports as allegations, never as findings. Design for 360px phones first, then tablet and desktop up to 1920px. Provide light and dark modes. Support English, Hindi and Malayalam (Devanagari and Malayalam scripts need generous line height and no text clipping), with room for Tamil, Bengali, Telugu and Marathi.

## Tone and look
Calm, serious, trustworthy, not alarmist. Think quiet newsroom meets public library. Warm paper neutrals, one deep teal accent, a serif for large headlines only, a clean sans for everything else. Plenty of whitespace, full-width section bands with soft alternating backgrounds, large tap targets (44px minimum), strong focus rings. Do not use stock photos of people, handcuffs, or red alarm styling. No dark patterns.

## Hard design rules (must be visible in the UI)
1. Reporters are anonymous: no login, no account, no name, email or phone fields anywhere on public pages.
2. No cookies, analytics, chat widgets, embedded maps, social buttons or any third-party content. Fonts are self-hosted.
3. After submitting a report there is NO receipt, NO reference number and NO tracking link. The confirmation screen says this on purpose and explains why.
4. Every published report is labelled as an allegation, not a finding.
5. Severity is never shown by colour alone: always colour plus a shape plus a word (levels 1 to 4).
6. Anything that is demo content carries a visible "Sample data" label, and a site-wide sample-data banner is shown until real reports exist.
7. Never promise a review time. Backlog status text changes with the real state (normal, busy, paused).
8. Unconfirmed facts (team, funding, partners, grievance officer, press contact) show as "Pending".
9. Charts always have a texture pattern, direct value labels, and a data table alternative. The map always has a table alternative.

## Global components
- Sticky header: logo, main nav (Report, Reports, Map, Dashboard, How it works, Safety), theme toggle, language switcher, and a prominent "Leave quickly" button that instantly jumps to a neutral site (also on Esc pressed twice).
- Slim banners: "Prototype" banner and "Sample data" banner, short on mobile.
- Footer: nav groups (About, Press, Trust, FAQ, Legal: Terms, Privacy, Grievance), accessibility note, map attribution.
- Skip link, breadcrumb-free simple navigation, friendly 404 and error pages, loading skeletons, empty states, toasts, dialogs (native), tabs, tooltips, stepper, progress bar, badges (status, severity, sample), cards, tables with sortable headers, radio groups, comboboxes, file dropzone.

## Pages and features

### 1. Home
- Hero: serif headline, one-sentence promise, primary button "Report anonymously", secondary "How it works", language switcher.
- Safety panel beside the hero: No login, No tracking, Never collected (IP and device details not stored), link to safety advice.
- "How it works" in three steps: report privately, people review it (serious reports need two reviewers), published as an allegation.
- "Where reports come from" India map teaser with link to the full map (only when published reports exist).
- Latest published reports (3 cards).
- Resolution wins section with an honest empty state.
- "Is this safe?" box with practical tips.
- Partner strip that only appears once partners are confirmed.

### 2. Report flow (the most important screen)
- 4 steps, one question per screen on mobile, large inputs, progress indicator, back and next, never loses text while the page is open (in memory only, nothing saved in the browser).
- Step 1 Where: state or union territory (searchable combobox of all 28 states and 8 UTs), office type (radio cards with icons), office name (free text, optional).
- Step 2 What happened: category (bribe demanded, ghost work, fake documents, misuse of funds, harassment, other), when it happened (this week, this month, this year, longer ago), the story (40 to 3000 characters with a live counter).
- Live identifier warnings while typing: soft inline hints when the text looks like a phone number, email, Aadhaar-like number, PAN, vehicle plate or a name with a title ("Mr", "Smt"). Hints suggest removing it, never block.
- Step 3 Evidence (optional): up to 4 images (JPEG, PNG, WebP, 10MB each). Explain that photo metadata (location, device) is removed in the browser before sending, show a thumbnail with a remove button. Documents are not accepted yet, say so.
- Step 4 Review and send: summary of what will be sent, a plain statement that nothing identifying is collected, the allegation notice, a Send button.
- Offline tolerant: if the network fails, show "We will keep trying while this page is open" with retry state, nothing stored on the device.
- Confirmation: "Sent. There is no receipt, on purpose." Explain why, link to safety advice, a Leave quickly reminder, and a button to report another.
- Preview-mode variant: when intake is closed, the form works but states clearly that nothing was sent or kept.
- Paused and busy states: banner explaining intake is paused or reviews are running behind (no promised times).

### 3. Browse reports
- Filters in the URL (shareable): state, office type, category, severity, date range, search text, sort.
- Toggle between card view and table view, pagination, active-filter chips with clear all, result count, empty state.
- Each card: reference (sample refs look like SMP-0001), category, office, state, severity badge, day published, a 2 to 3 line excerpt, "Allegation, not a finding" label.

### 4. Report detail
- Full published text (already redacted by reviewers), severity badge, office and state links, date at day precision, allegation notice, "how this was reviewed" note (two reviewers for serious reports), share link, report-a-problem link for takedown requests.

### 5. Map
- India choropleth by state and UT with a pattern-based legend (not colour alone), hover and keyboard focus tooltips, click to open the state page, a complete table alternative below, attribution and a boundary disclaimer.
- Note that darker means more published reports, not more corruption.

### 6. State pages and office pages
- Headline numbers, a bar chart by category, the list of published reports for that state or office type, and links to browse with filters preset.

### 7. Dashboard
- Three charts: reports by office type, by category, by severity. Each has: texture patterns, direct value labels, a data table, Download PNG, Download CSV, and a copyable iframe embed code.
- Embeddable chart pages (bare layout, frameable by any site).

### 8. Resolutions
- A timeline of confirmed outcomes (office changed, authority acted), each with a public source link, and before and after charts. Honest empty state when none exist.

### 9. Content pages
How it works, Safety (device, network, Tor mirror note, printable safety card, public-device guide), FAQ (accordion), Trust (what is and is not live), About (mission, team Pending, funding Pending, governance Pending, partners Pending, map credits), Press (press contact Pending, partner section, downloadable assets), Legal: Terms, Privacy, Grievance (each with a clear "Draft, not yet reviewed by counsel" notice).

### 10. Staff desk (separate dense layout, never indexed)
- Sign-in: invite-only email magic link plus authenticator code. Roles: admin, reviewer, partner (read-only, never sees raw text).
- Review queue: reference, category, severity badge, age in whole days against the team's target with a status badge (within target, due soon, past target), reviewers needed (1 or 2) and approvals so far, cluster flag for possible duplicates, status. Filter box, keyboard navigation.
- Detail pane: raw report text (read only, selectable), suggested identifiers listed with one-click Redact and Redact all, "Redact selection", Undo redactions, a live "what will be published" preview, evidence thumbnails (signed, expiring links), Approve and Decline (decline requires a reason, no personal details).
- Two-reviewer rule: the second approval must come from a different person, any redaction edit cancels earlier approvals, approval is blocked while detected identifiers remain unredacted, raw text is deleted the moment a decision is made.
- "Acting as" switcher in the prototype, workload view and assignment (load-balanced), summary counts (open, past target, waiting for second reviewer).
- Audit trail panel: append-only, hash-chained list (actor, action, reference, short hash), a "Chain intact / Chain broken" indicator. Never shows report text.
- Keyboard shortcuts with a help dialog: j and k move, s redact selection, x redact suggestions, u undo, a approve, d decline, 1 and 2 switch reviewer, / filter, ? help. Live region announcements for every action.
- Capacity view: backlog size, oldest item age, reviewers on duty, estimated days to clear, public banner state preview, staffing calculator inputs.
- Admin: invite users, assign roles, pause intake switch, staged rollout settings (enabled states and office types), API key management.
- Partner role: read-only queue metadata and published text.

### 11. Journalist and researcher tools
- Export published reports as CSV or JSON with a data dictionary page, saved filters, threshold alerts (for example "notify when a state passes N reports in a month"), and rate-limited API keys with a usage view.

### 12. System states to design
Loading skeletons, empty states, offline, intake paused, reviews running behind, 404, 500, rate-limited ("please try again later"), file too large or wrong type, unsupported browser, print styles for the safety card.

## Accessibility and quality targets
WCAG 2.2 AA, contrast checked in both light and dark, full keyboard support, visible focus, screen reader labels and live regions, reduced-motion respected, no motion-only information, tap targets 44px, text resizable to 200 percent, high contrast mode friendly. Lighthouse 95 or higher with zero third-party requests.

## Deliverables I want from you
1. A design system page: colour tokens (light and dark), type scale, spacing, radius, shadows, all components above in all states.
2. Screens for every page above at 360px and 1280px, in light and dark.
3. The full report flow as a connected prototype, including offline, paused and confirmation states.
4. The staff desk as a dense desktop layout and a usable tablet layout.
5. Hindi and Malayalam variants of the home page and report flow to check text fit.
