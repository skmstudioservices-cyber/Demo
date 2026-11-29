#!/usr/bin/env python3
"""Regenerate builds/index.html and designs/index.html from the folder tree.

Run from the repo root:  python3 scripts/build-galleries.py
Deterministic: the galleries are derived, never hand-edited, so a new build or
design folder appears automatically and nothing goes missing between runs.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
B = ROOT / "builds"
D = ROOT / "designs"

TYPE_LABEL = {
    "tools": "Tools — calculators, checkers, converters",
    "trackers": "Trackers — pages that hold a running number",
    "guides": "Guides — static explainers",
    "dashboards": "Dashboards — multi-metric views",
    "redesigns": "Redesigns — new UI for an existing site",
}
TYPE_ORDER = ["tools", "trackers", "guides", "dashboards", "redesigns"]

def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

# ---------------- builds ----------------
builds = []
for p in sorted(B.glob("*/*/meta.json")):
    m = json.loads(p.read_text())
    m["_dir"] = p.parent.relative_to(B).as_posix()
    m["_type"] = p.parent.parent.name
    builds.append(m)

def card(m):
    score = f"{m.get('score')}/45 · " if m.get("score") else ""
    bits = [f"<code>{esc(m.get('build_type', 'tool'))}</code>", f"tier {esc(m.get('tier', '—'))}", esc(m.get("verdict", ""))]
    return f"""    <article class="card">
      <div class="card-head"><h2>{esc(m['title'])}</h2><span class="pill">{esc(m['status'])}</span></div>
      <p class="concept">{esc(m.get('concept', ''))}</p>
      <dl>
        <div><dt>Type</dt><dd>{' &middot; '.join(b for b in bits if b)}</dd></div>
        <div><dt>Target</dt><dd><code>{esc(m.get('target_site', '—'))}</code> &rarr; <code>{esc(m.get('target_url_path', '—'))}</code></dd></div>
        <div><dt>Window</dt><dd>publish by {esc(m.get('publish_by', '—'))} &middot; hard stop {esc(m.get('hard_stop', '—'))}</dd></div>
        <div><dt>Computes</dt><dd>{esc(m.get('formula', '—'))}</dd></div>
        <div><dt>Sample</dt><dd>{esc(m.get('sample_run', '—'))}</dd></div>
      </dl>
      <p class="links"><a class="primary" href="/builds/{m['_dir']}/">Open build</a>
        <a href="/builds/{m['_dir']}/spec.md">Spec</a>
        <a href="/builds/{m['_dir']}/draft.md">Draft</a>
        <a href="/builds/{m['_dir']}/meta.json">meta.json</a></p>
    </article>"""

sections = []
for t in TYPE_ORDER + sorted({m["_type"] for m in builds} - set(TYPE_ORDER)):
    group = [m for m in builds if m["_type"] == t]
    if not group:
        continue
    sections.append(f'<div class="type">{esc(TYPE_LABEL.get(t, t.title()))}</div>')
    sections += [card(m) for m in group]

(B / "index.html").write_text((ROOT / "scripts" / "builds-shell.html").read_text().replace("{{SECTIONS}}", "\n".join(sections)).replace("{{COUNT}}", str(len(builds))))

# ---------------- designs ----------------
designs = []
for p in sorted((D / "layouts").iterdir()):
    if not p.is_dir():
        continue
    md = (p / "design.md").read_text() if (p / "design.md").exists() else ""
    title = md.splitlines()[0].lstrip("# ").strip() if md else p.name
    m = re.search(r"\*\*Source:\*\* `([^`]+)`", md)
    designs.append({"slug": p.name, "title": title, "src": m.group(1) if m else "—"})

cards = "\n".join(f"""    <article class="card">
      <div class="card-head"><h2>{esc(d['title'])}</h2><span class="pill">{esc(d['slug'])}</span></div>
      <p class="src">Source build: <code>{esc(d['src'])}</code></p>
      <p class="links"><a class="primary" href="/designs/layouts/{d['slug']}/preview.html">Open preview</a>
        <a href="/designs/layouts/{d['slug']}/theme.css">theme.css</a>
        <a href="/designs/layouts/{d['slug']}/design.md">design.md</a></p>
    </article>""" for d in designs)

(D / "index.html").write_text((ROOT / "scripts" / "designs-shell.html").read_text().replace("{{CARDS}}", cards).replace("{{COUNT}}", str(len(designs))))

print(f"builds: {len(builds)} · designs: {len(designs)}")
