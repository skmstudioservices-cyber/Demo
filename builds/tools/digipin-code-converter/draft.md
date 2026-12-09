# Your DigiPIN is not your PIN code plus four characters — and the arithmetic proves it

*Publish-ready draft. Target: digipincode-india, `/digipin/converter/`. Word count: 1,110 in the post, plus a 326-word FAQ block. Every figure below carries a source and a date.*

---

In September 2026, when India Post's DigiPIN finally reached the general news pages, the explanation that travelled was the tidy one: it is your six-digit PIN code with four extra characters bolted on, so a courier can find your door instead of your neighbourhood. India Today ran that framing on 3 and 4 September 2026. It is wrong, and the correction is easy to demonstrate.

A DigiPIN is ten characters of pure latitude and longitude. The PIN code never enters the calculation. You can prove it in ten seconds with two coordinates a couple of kilometres apart: their first six characters split, and neither code contains a PIN code anywhere inside it.

Here is what the ten characters actually are.

## A 36-degree square, cut sixteen ways, ten times

The Department of Posts published the specification as a technical document, final version, March 2025. It defines a bounding box around the country — longitude 63.5° E to 99.5° E, latitude 2.5° N to 38.5° N, a 36° × 36° square — and cuts it into a 4 × 4 grid. Each of the sixteen cells is labelled with one of sixteen symbols: **2 3 4 5 6 7 8 9 C F J K L M P T**. The label of the cell your point falls in becomes the first character of the code.

Then that cell is cut into sixteen again. The second character is its label. Ten times over.

The result is 16¹⁰ possible cells — **1,09,95,11,62,77,776**, about 1.1 trillion — each roughly 3.8 metres across at the tenth level (technical document, §3.5). The symbol set deliberately excludes I, O, 0, 1, S, B and G, because a code that gets read aloud over a phone or scanned by a courier's handheld cannot afford confusable characters.

That is the whole system. No registry, no lookup table, no postal database. Ten characters that are a path down a quad-tree.

## What a code tells anyone who holds it

This is the part that deserves more attention than it got. A PIN code says which post office serves you. A DigiPIN says where your door is, to within about four metres, and it does so in both directions: the arithmetic that produces a code also reverses it.

We built the reverse direction into a free converter, and it runs entirely in the browser with no network request. Paste a code and it returns the cell's centre and four edges. Two examples published by India Post's own open-source repository (`INDIAPOST-gov/digipin`) are the test suite: latitude 13.11179621, longitude 80.20264269 encodes to **4T396F42L7**, and the code **4P3JK852C9** decodes to **12.971601, 77.594584**. The converter reproduces both exactly, and says so on the page every time it loads.

Transclew's 7 November 2026 analysis made the same point in words: "a DIGIPIN, given out with your name, tells the reader where your door is to within about 4 metres, and anyone can work that out without asking India Post." The converter is that sentence, executable.

The Department of Posts has proposed a consent layer for exactly this problem. DHRUVA — the Digital Hub for Reference and Unique Virtual Address — would let a courier receive your written address and DigiPIN only with your permission, and only for as long as you allow. A draft amendment to the Post Office Act, 2023 was published for comment on 1 December 2025 (Press Information Bureau, 1 December 2025; The Hindu, 4 December 2025). It is still a draft. Until it becomes something else, a DigiPIN in the wrong place is a door number in the wrong place.

## How much of the grid India actually uses

One number makes the design legible. India's land area is 32,87,263 km². A level-10 cell is about 3.82 m on each side, so about 14.6 m². Divide the country by the cell and it needs roughly **22,506 crore cells** — about **20.5%** of the 1,09,951 crore the ten characters can hold. The remainder covers the maritime economic zone, open sea, and neighbouring territory inside the same bounding box.

That slack is the reason the code is future-proof in a way a PIN code is not. If the department ever needs eleven characters, the first ten still point at the same 3.8-metre square. Nothing would need reissuing.

## Where the rollout actually stands

The dates are worth keeping straight, because most coverage does not:

- **7 March 2025** — DigiPIN launched, with the source code released publicly (Press Information Bureau, 19 December 2025).
- **27 May 2025** — the "Know Your DIGIPIN" web application launched, converting coordinates to codes and back (same release).
- **May 2026** — the standard was revised (Transclew, 7 November 2026).
- **9 May 2026** — Speed Post had delivered to about 30 trial users across five states using only a name and a digital address on the cover; nationwide rollout was described as roughly eighteen months away (Onmanorama and Firstpost, 9 May 2026).
- **September 2026** — the department's public communication push, which is when the PIN+4 framing spread.

India Post is explicit that DigiPIN does not replace the PIN code. It is an additional address attribute, written alongside the address; post is still sorted by the six digits (Transclew, 7 November 2026). No rule yet requires a courier, a bank or a government office to accept one.

Which means the practical question for most readers is not "when does this become mandatory" but "what does my code say about me, and what do I do with it". Both are arithmetic questions. Both are answered by running the conversion in both directions and looking at the output.

## The converter

The tool is free, has no login, and works with the network switched off. It does three things:

1. **Coordinate → DigiPIN.** Enter a latitude and longitude; get the code in the 3-4-3 display form, the cell's centre and edges, and the ten-level prefix ladder showing exactly how much each character narrows the search — from a 1,000 km continent-scale cell down to a 3.8 m square.
2. **DigiPIN → cell.** Paste a code and get the same cell back, with its north–south and east–west size at that latitude. Lines of longitude converge, so a cell in Delhi is 3.82 m × 3.36 m while the same cell near the equator is nearly square.
3. **The PIN-code check.** Two points, encoded side by side, showing the prefixes split and no PIN code appears in either.

If you have ever had a parcel returned for an incomplete address, the useful next step is not the code — it is a verified address. That is a different job, and there are people near you who do it for a living.

---

## FAQ

**Is a DigiPIN the same as a PIN code with four characters added?**
No. The ten characters are ten levels of a 4 × 4 grid computed from latitude and longitude alone. There is no field in the code reserved for the PIN. Two points in one PIN code produce different DigiPINs as soon as they are far enough apart.

**Then why do some DigiPINs look like a PIN code with a suffix?**
Digits 2 to 9 are among the sixteen symbols, so a code can start with six digits. A code beginning `110001` is not Delhi's PIN code; it is a cell in the level-6 grid that happens to carry those labels. Decode it and you get a latitude and longitude, not a post office.

**How precise is a ten-character code?**
About 3.8 m north–south and between 3.2 m and 3.8 m east–west depending on latitude (technical document, March 2025, §3.5). At Delhi's latitude the cell is 3.82 m × 3.36 m.

**Do I need a GPS to get one?**
You need coordinates to about five decimal places. A phone's location, a map pin or a surveyed point all work. India Post's "Know Your DigiPIN" application does the same conversion online; the converter above exists to show the arithmetic and to work offline.

**Does the code change if I move house?**
The code names a point, not a person. Move, and you get the code of the new point. Nothing carries over — which is why the department calls it a location attribute rather than an identity.

**Is it mandatory?**
No. No rule in the documents reviewed requires a courier, a bank or a government office to accept a DigiPIN (Transclew, 7 November 2026). It is an additional attribute, not a replacement.

**Can anyone decode my DigiPIN?**
Yes. That is the design, and it is why the code deserves the same care as a door number rather than the same care as a PIN code.

---

*Sources: Department of Posts, "Digital Postal Index Number (DIGIPIN): National Level Addressing Grid", technical document, final version, March 2025; India Post open-source repository `INDIAPOST-gov/digipin`, read 9 December 2026; Press Information Bureau, 19 December 2025 and 1 December 2025; The Hindu, 4 December 2025; Transclew, 7 November 2026; Onmanorama and Firstpost, 9 May 2026; India Today, 3 and 4 September 2026.*
