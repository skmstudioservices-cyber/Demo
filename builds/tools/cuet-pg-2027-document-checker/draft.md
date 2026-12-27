# CUET PG 2027 registration is open, and the form fails at step one — not at the fee

*Draft for examstatus · target keyword: CUET PG 2027 registration last date · publish by 8 January 2027 · hard stop 11 January 2027, 11:50 pm IST*

**Byline block:** Updated 27 December 2026. All NTA dates on this page are the agency's own tentative dates, carried by the Times of India and Jagran Josh on 22 December 2026 from the NTA public notice dated 21 December 2026.

---

CUET PG 2027 registration opened on 21 December 2026 and closes on **11 January 2027 at 11:50 pm IST** — the same moment for the form and for the fee payment (NTA notice, 21 December 2026; Times of India, 22 December 2026). Candidates who miss it get one more window: 12 to 15 January 2027 with a ₹500 late fee on top of their category fee (Adda247, 22 December 2026). The correction window runs 16 to 18 January 2027, the exam city slip comes on 10 February, the admit card on 23 February, and the examination begins on 2 March 2027 (Times of India, 22 December 2026; Adda247, 22 December 2026).

There are 109 subjects in the 2027 cycle (AglaSem, 22 December 2026).

The part that stops people is earlier.

## The step that fails before the fee does

On 14 December 2026 — a week before the form opened — NTA put out a public notice that was really a warning. Candidates were told to make sure their Aadhaar card, UDID card, disability certificate and category certificate were accurate, valid and updated **before** they filled the form. The notice asked them to log in with their own DigiLocker, JanParichay or e-Pramaan (MeriPehchaan) credentials, to do a Re-KYC through DigiLocker so the latest details are fetched, and to make sure the name and date of birth on the application are the same as on the Class 10 certificate or marksheet (NTA public notice, 14 December 2026).

Then registration moved. This year an applicant first creates a **My NTA Profile** at exams.nta.gov.in, a one-time account that every NTA exam now runs through, and then selects CUET PG 2027 from the ongoing exams list (Careers360, 26 December 2026). Creating the profile does not complete the CUET PG application — it only creates the account. Identity is verified through MeriPehchaan (which includes the e-Pramaan and APAAR options), and candidates share documents through that login rather than uploading everything by hand (Careers360, 22 December 2026; FormSarthi, 16 December 2026).

So a candidate with no My NTA Profile, or with a name that does not match the Class 10 certificate, never reaches the form at all. That is the failure mode of this cycle, and it is invisible until it happens to you at 11 pm on 10 January.

## The documents NTA actually asks for

Ten items, and only ten. Nine of them are listed by Shiksha on 24 December 2026; the My NTA Profile comes from the NTA flow itself.

| What | Why NTA wants it | The rule |
|---|---|---|
| My NTA Profile | The account the application runs through | Created at exams.nta.gov.in (Careers360, 26 Dec 2026) |
| MeriPehchaan / DigiLocker identity | Verification before the form opens | Log in with your own credentials; name and date of birth must match Class 10 (NTA, 14 Dec 2026) |
| Aadhaar | Identity, Re-KYC | Accurate, valid, Re-KYC done through DigiLocker (NTA, 14 Dec 2026) |
| Photograph | Uploaded with the form | JPG/JPEG, 10–200 KB, 200×230 px, 200 DPI, white background, 80% of the face visible including ears, no mask (Shiksha, 24 Dec 2026) |
| Signature | Uploaded with the form | JPG/JPEG, 4–30 KB, 140×60 px, 200 DPI (Shiksha, 24 Dec 2026) |
| Class 10 certificate or marksheet | The name and date of birth proof | Must match the form exactly (NTA, 14 Dec 2026) |
| Class 12 marksheet or certificate | Qualification details | Entered in the form (Shiksha, 24 Dec 2026) |
| Graduation marksheets, degree or provisional certificate | Undergraduate details | Entered in the form (Shiksha, 24 Dec 2026) |
| Category certificate (SC / ST / OBC-NCL / EWS) | Reservation category | OBC-NCL must be on the central list; a state-list certificate is filed as General (Adda247, 22 Dec 2026) |
| UDID / disability certificate | PwD / PwBD only | PDF, 50–300 KB (Shiksha, 24 Dec 2026) |

Two of those are worth more than the rest, because missing them stops the application outright. NTA also advises that the correction facility may not be available for the photograph and the signature — so get both files right before you submit, not during 16–18 January (Shiksha, 24 December 2026).

## What the form will cost

The fee is charged for up to two papers, with each extra paper billed at the category rate (Times of India, 22 December 2026):

| Category | Up to 2 papers | Each extra paper |
|---|---|---|
| General | ₹1,400 | ₹700 |
| Gen-EWS / OBC-NCL | ₹1,200 | ₹600 |
| SC / ST / Third Gender | ₹1,100 | ₹600 |
| PwD / PwBD | ₹1,000 | ₹600 |
| Outside India | ₹7,000 | ₹3,500 |

So a General candidate picking three papers pays ₹1,400 + ₹700 = **₹2,100** — and ₹2,600 if they file between 12 and 15 January instead. Processing charges and GST are extra.

## The tool: score your own file before you pay

We built a checker for exactly this. It asks ten yes/no questions — the ten items above — and returns a readiness score out of 100, the fee you will pay today, and the number of days left to 11 January.

The weights are the honest part. The My NTA Profile and the MeriPehchaan-linked identity each carry 20 points, because either one missing means the form never opens. Aadhaar carries 12. The photograph carries 10 and the signature 8, because the correction window may not cover them. Class 10 carries 8, Class 12 and the graduation papers 6 each, the category certificate 6 and the UDID certificate 4. The weights add to 100.

Mark an item **N/A** — the category certificate if you are General, the UDID certificate if you are not applying under PwD — and it leaves both the score and the denominator. Everything else counts against you.

Your score is:

**score = 100 × (weight of the items you have) ÷ (weight of the items that apply to you)**

Tick everything except the signature as a General candidate and you get 100 × 82 ÷ 90 = **91.1 out of 100** — "almost ready", one item short, worth 8 of 90 applicable points. Leave either blocker unticked and the verdict changes to "will fail at step one", whatever the score says.

It also prices your fee, tests whether your photograph and signature fall inside NTA's file-size bands, prints every date with its source, and re-runs its own arithmetic on load.

**[Check your CUET PG 2027 document set →]**

Then set the alert on the CUET PG 2027 hub page — we will message you on the registration close date, not the morning after it.

---

## FAQ

**What is the last date for CUET PG 2027 registration?**
11 January 2027, 11:50 pm IST, for both the form and the fee payment. The late window is 12–15 January 2027 with a ₹500 late fee (NTA notice, 21 December 2026; Times of India, 22 December 2026).

**Can I correct my photograph or signature later?**
Do not plan for it. The correction window is 16–18 January 2027, but NTA advises that correction of the photograph and signature may not be available (Shiksha, 24 December 2026).

**Do I upload my documents, or does DigiLocker send them?**
NTA's advisory of 14 December 2026 asks candidates to log in with their own DigiLocker, JanParichay or e-Pramaan (MeriPehchaan) credentials and to complete a Re-KYC through DigiLocker so the latest details are fetched. Careers360 reported on 22 December 2026 that documents are shared through that login rather than uploaded by hand.

**What happens if my name does not match my Class 10 certificate?**
NTA's advisory of 14 December 2026 says the name and date of birth in the application must be the same as on the Class 10 certificate or marksheet. A mismatch is the most common way a candidate stalls at identity verification.

**How many papers are there in CUET PG 2027?**
109 subjects, per the NTA notice of 21 December 2026 as reported by AglaSem on 22 December 2026. The fee covers two papers; each extra paper costs ₹600–₹700 by category.

**Is there an age limit or a minimum percentage for CUET PG 2027?**
Eligibility is set by each participating university, not by NTA. Read the CUET PG 2027 information bulletin and the university's own admission notice.

---

*Sources: NTA public notice dated 21 December 2026; NTA advisory dated 14 December 2026; Times of India, 22 December 2026; Jagran Josh, 22 December 2026; Adda247, 22 December 2026; Shiksha, 24 December 2026; Careers360, 22 and 26 December 2026; UniList, 24 December 2026; AglaSem, 22 December 2026. Not affiliated with the National Testing Agency.*
