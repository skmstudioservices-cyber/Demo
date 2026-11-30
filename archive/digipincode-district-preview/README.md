# digipincode-static — rescued 1 December 2026

Source: `skmstudioservices-cyber/digipincode-static`, archived here because the
repo was about to be deleted and two things in it are worth keeping.

## What is actually in it

| File | What it is | Worth |
|---|---|---|
| `src/data/solan.json` | **2,000 real villages** of Solan district, Himachal Pradesh — name, slug, tehsil, pincode, plus 31 post offices | **High.** Real data, 267 KB, matches the pincode site's dataset shape |
| `src/pages/district/[slug].astro` | District page template: A–Z jump bar, live filter box, tehsil grouping, breadcrumbs, SEO title and description built from the record counts | **High.** This is the district-hub page the digipincode redesign needed |
| `src/layouts/Base.astro` | Page shell | Medium — reusable |
| `src/styles/global.css` | Styling for the above | Medium |
| `src/pages/index.astro` | Landing page | Low |
| `astro.config.mjs`, `package.json` | Astro 7.4.12 build config | Reference only |

## The build failure, fixed

The repo's three failed deployments were caused by one line:

```js
const districts = [solan];          // component scope
export function getStaticPaths() {
  return districts.map(...)          // hoisted out of that scope -> "districts is not defined"
}
```

Astro hoists `getStaticPaths()` out of the component frontmatter, so a `const`
declared in the body is not visible inside it. The fix is to build the list
inside the function:

```js
export function getStaticPaths() {
  const districts = [solan];
  return districts.map(d => ({ params: { slug: d.district.slug }, props: { d } }));
}
```

Applied in the archived copy. This was never a data problem or an Astro version
problem — it was scope.

## How to use it

The data file is the valuable part. `solan.json` has the shape:

```json
{
  "district": { "name": "Solan", "slug": "solan", "state": "Himachal Pradesh", "state_slug": "himachal-pradesh" },
  "villages": [ { "lgd_code": null, "name": "Aambad (577)", "pincode": "173223", "population": null, "slug": "aambad-577", "tehsil": "Solan" } ],
  "pincodes": [ { "delivery": "Delivery", "office_name": "Danoghat BO", "office_type": "BO", "pincode": "171102", "taluk": null } ]
}
```

Generate the same shape for every district and the template produces a page per
district. That is the "768 district hubs" structure the pincode redesign needs,
already written and now buildable.

## Not carried over

`node_modules`, `.git` history, and the 14 near-identical
`feat(preview): static district-page build` commits — the repo's history was
twelve attempts at the same page, each failing on the same scope bug.
