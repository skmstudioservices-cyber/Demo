# SKM Lab Portal Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make `skm-lab.pages.dev/` the SKM Lab portal while preserving the existing Near Me directory and finder URLs.

**Architecture:** Keep the existing static HTML structure and avoid adding a framework or runtime dependency. Move the current directory homepage unchanged to `/near-me/index.html`, replace root with a lightweight portal, and add a shared navigation stylesheet/script to the existing section pages.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, GitHub, Cloudflare Pages deployment bridge.

**Spec:** Approved project direction from the conversation: Home, Builds, Ideas, Designs, Audits, Near Me, Analytics; preserve all existing finder URLs and avoid breaking SEO.

## Global Constraints
- Preserve all individual finder HTML paths.
- Preserve the current Near Me content and update its canonical URL to `https://skm-lab.pages.dev/near-me/`.
- Root becomes the SKM Lab portal.
- Keep existing section-specific styles and analytics data behavior intact.
- No new paid service, framework, package, or external runtime dependency.
- Do not claim production deployment until live routes are smoke-tested.

## Review Focus
- Existing finder links still resolve after moving the directory homepage.
- Relative and absolute asset paths remain valid under `/near-me/`.
- Navigation works on narrow screens and has a visible active section.
- The Ideas route must not expose raw JavaScript as a user-facing page.
- Analytics refresh, links, and data-source fallback remain unchanged.

---

### Task 1: Preserve and relocate the Near Me directory

**Files:**
- Create: `near-me/index.html`
- Modify: `index.html` (replace with portal after preserving original)
- Test: static link/canonical checks

- [ ] Copy the current root directory homepage to `near-me/index.html`.
- [ ] Update only its title/canonical and navigation destinations as required.
- [ ] Confirm its 40+ finder links still point to the unchanged root-level finder pages.

### Task 2: Build the SKM Lab portal

**Files:**
- Modify: `index.html`
- Create: `css/lab-portal.css`

- [ ] Create a portal landing page with direct cards for Builds, Ideas, Designs, Audits, Near Me, and Analytics.
- [ ] Include a concise project status/quick-access layout, responsive design, and no fabricated metrics.
- [ ] Add semantic landmarks, accessible labels, and a clear mobile layout.

### Task 3: Standardize section navigation

**Files:**
- Create: `js/lab-nav.js`
- Modify: `builds/index.html`, `designs/index.html`, `audits/index.html`, `analytics/index.html`, and the actual Ideas UI if one exists.

- [ ] Add the same Home / Builds / Ideas / Designs / Audits / Near Me / Analytics navigation.
- [ ] Mark the active section and provide consistent return-to-Home navigation.
- [ ] Do not inject navigation into the Ideas data file unless a real page consumes it.

### Task 4: Verify and deploy

- [ ] Check HTML structure, internal navigation targets, canonical URL, and preserved finder targets.
- [ ] Check the Analytics page's protected data-source and refresh logic is unchanged.
- [ ] Commit changes on this feature branch.
- [ ] Queue deployment through the existing `digipincode-india` bridge only after source validation.
- [ ] Smoke-test root, Near Me, section pages, and representative finder URLs before calling it verified.
