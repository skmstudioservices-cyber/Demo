# Is this loan app in the RBI's directory? What the 3,207-entry list does and does not tell you

*Publish-ready draft · skmtools · 29 December 2026 · every figure carries its source and date*

The Ministry of Finance said on 28 December 2026 that the Reserve Bank's public directory of Digital Lending Applications (DLAs) held **3,207 entries as on 22 December 2026**, and that **674 fraudulent loan apps had been blocked up to 30 November 2026** (Ministry of Finance statement, reported by PTI and The Economic Times, 28 December 2026). The same statement says loan apps offered on the Google Play Store are required to be included in the RBI's list.

That requirement turns the directory into a check anyone can run in ten seconds. It also leaves a question the directory cannot answer on its own, which is why we built a checker that prints both halves.

## What the directory is

The RBI operationalised the directory on 1 July 2025. A regulated bank, NBFC or housing finance company files the apps it uses on the RBI's CIMS portal, and the RBI publishes the list "as is, without any further validation check by the Reserve Bank" (RBI press release, 8 May 2025). Each entry names the app, the regulated entity, the platform, and the lender's grievance officer.

Read that caveat carefully. The directory answers one question: **is this app associated with a regulated lender?** It does not say the app is cheap, that its recovery calls are lawful, or that the RBI has approved it.

The count is also not a count of apps. An entry is a filing: the same app appears once per lender and once per platform. A third-party parse counted about 1,230 distinct app names on 21 December 2026 (gocredit.money, third-party estimate, checked 21 December 2026). Search the exact name the store shows you.

## Why the check matters now

The complaint numbers moved fast. Complaints about illegal loan applications on the National Cyber Crime Reporting Portal ran at **29,142 in 2023, 34,203 in 2024, 54,771 in 2025 and 66,772 between 1 January and 31 October 2026** (PIB, Ministry of Home Affairs written reply in the Rajya Sabha, 23 December 2026). That is more than double in under four years, and the 2026 figure is already 22 per cent above the whole of 2025 (Business Standard, 28 December 2026).

The regulator's own inbox tells the same story. Complaints to RBI Ombudsman offices under "Recovery / Unfair practices" rose from **8,024 in 2024-25 to 13,145 in 2025-26 to 24,964 in 2026-27**, and complaints specifically about digital lending apps rose from **1,396 to 1,343 to 2,278** over the same three years (Finance Minister's Lok Sabha reply, reported by Business Standard, 28 December 2026).

And on 1 January 2027, nine RBI amendment directions dated 6 August 2026 take effect.

## What changes on 1 January 2027

The amendment directions apply to commercial banks, small finance banks, local area banks, regional rural banks, rural co-operative banks, all-India financial institutions, NBFCs and housing finance companies (RBI press release, 6 August 2026). The paragraphs a borrower can actually check are:

- **454X** — an employee or recovery agent visiting you must display an identity card issued by the bank or the agency.
- **454Y(4)** — calls and visits only between 08:00 and 19:00, unless you have expressly asked otherwise.
- **454Z(1)–(8)** — eight practices are "harsh": abusive or minatory language; posting your video, audio or personal details on social media; inappropriate messages; excessive or out-of-hours calling; threatening or anonymous calls; intimidating your relatives, referees, friends or co-workers; any threat of violence; false representations about the debt.
- **454Q** — recovery targets and incentive structures must not induce harsh practices.
- **454AA** — a dedicated recovery-grievance mechanism, with the grievance officer's name, email, phone and address in every recovery communication.

None of this is new in principle. What is new is that the rules are consolidated, dated and effective from Friday.

## The check we built

The checker has two halves. The first is a search box over the directory, printing the date of the pull beside the answer. The second scores three things the directory does not tell you.

The score is out of 100:

**R = 45·L + 20·N + 20·K + 15·D**

- **L (45)** — the app name as the store shows it. An exact match in the directory earns 45, a partial match 20, no match 0.
- **N (20)** — the lender named inside the app, and in the Key Facts Statement, is the entity the directory names.
- **K (20)** — you were shown a Key Facts Statement before signing: APR, total repayment, cooling-off period.
- **D (15)** — the app did not ask for your contacts, photos, files or call logs.

Bands: 85–100 checks clear; 60–84 one check missing; 20–59 not confirmed; 0–19 red flags.

Worked example: an app that matches the directory exactly (45), names the same lender (20), did not ask for contacts (15), but never showed a Key Facts Statement (0) scores **80** — "one check missing". The listing is real; the paperwork was not.

The page also carries a four-question door check for a recovery visit, and the complaint ladder with every number dated.

## What an app may not touch

Under the RBI (Digital Lending) Directions, 2025, a digital lending app may not access your contact lists, files, photographs, call logs or telephony functions. Camera, microphone and location are allowed only for onboarding or KYC, with your explicit consent (Ministry of Finance statement, 28 December 2026). A lender must disclose the all-in cost in a Key Facts Statement, and give you a cooling-off period to exit without penalty.

If an app already has your contacts and is calling them, that is a paragraph 454Z problem from 1 January 2027 — and a cybercrime report today.

## Where to complain

1. The lender's grievance officer — the name and contact are in the directory entry and in your loan agreement.
2. No reply in 30 days, or not satisfied — the RBI Ombudsman.
3. Threats, abuse, morphed photographs — cybercrime.gov.in or 1930, and RBI's Sachet portal.

## FAQ

**Does a listing mean the app is safe?** No. The RBI publishes the list as filed, without further validation (RBI press release, 8 May 2025). It proves association with a regulated entity and nothing else.

**My app is not in the directory. Is it fake?** Not proven — some apps list under a different legal name. But it is a serious warning, because Google Play requires Indian personal-loan apps to be in the directory (Finance Ministry, 28 December 2026).

**Why 3,207 entries but fewer apps?** One app is filed once per lender and once per platform.

**How many apps have been blocked?** 674, to 30 November 2026 (PIB, 23 December 2026).

**Is this financial advice?** No. It is a dated lookup and arithmetic. It does not say an app is safe, and it does not say an app is fraudulent.

---

*Sources: Ministry of Finance statement, 28 December 2026 (PTI, The Economic Times); PIB, 23 December 2026, MHA reply in the Rajya Sabha; Business Standard, 28 December 2026, Finance Minister's Lok Sabha reply; RBI press release and nine amendment directions, 6 August 2026; RBI press release PR 2025-2026/288, 8 May 2025; RBI (Digital Lending) Directions, 2025; The Hindu, 28 December 2026 (8 NBFC registration certificates cancelled).*
