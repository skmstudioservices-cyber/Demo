# IBPS December: the 20% line that decides how many questions you should attempt

**Last checked: 6 December 2026.** Every date and every marking rule below is from a published source, named and dated in the sentence that carries it.

Two IBPS recruitment cycles run through December 2026, and they land in the same month by design rather than by accident. The RRB Office Assistant (Multipurpose) prelims under CRP RRBs-XV are being held on **6, 12 and 13 December 2026** (IBPS tentative calendar 2026–27, 16 January 2026; confirmed by The Times of India, 29 November 2026). The Clerk / Customer Service Associate Mains under CRP CSA-XVI is on **27 December 2026** (IBPS calendar, 16 January 2026; Jagran Josh, 1 December 2026).

Between those two dates, candidates do the same sum on the back of an envelope: how many questions should I attempt? The answer is not a feeling. It is a line, and the line sits at 20%.

## The rule that makes it a calculation

The RRB Office Assistant prelims carries 80 questions in 45 minutes, marked +1 for a correct answer and −0.25 for a wrong one (Jagran Josh, 4 December 2026). The Clerk Mains carries 160 questions across 200 marks in 125 minutes, also with 0.25 negative marking (Jagran Josh, 1 December 2026).

Four wrong answers cancel one right answer. Written out, your net score is:

**net = correct − 0.25 × wrong**

If you attempt *A* questions at accuracy *p*, then correct = A × p and wrong = A × (1 − p), so:

**net = A × (1.25p − 0.25)**

That bracketed term is the whole decision. At p = 0.20 it is exactly zero — every question you attempt is worth nothing at all. Below 20%, each attempt *subtracts* from your score, and the correct play is to leave the question blank. Above 20%, each attempt is worth 1.25p − 0.25 marks: at 40% accuracy that is 0.25 marks a question, at 60% it is 0.50, and at 80% it is 0.75.

The break-even is therefore not "roughly a quarter" or "about one in four, so guess if you can eliminate two options". It is exactly 20%, and that number has a consequence worth stating plainly: eliminating two of five options puts you at 33%, where each such guess earns +0.17 marks. Eliminating one puts you at 25%, worth +0.06. Eliminating none puts you at 20%, worth precisely nothing, while adding variance you cannot control.

## What it does to a real paper

Take an 80-question prelims and 62% accuracy on what you attempt. Attempting all 80 gives 49.60 correct and 30.40 wrong:

**49.60 − 0.25 × 30.40 = 49.60 − 7.60 = 42.00 marks**

Attempt 60 at the same accuracy and you get 37.20 correct and 22.80 wrong, for **31.50 marks**. The twenty questions you were going to skip are worth 10.50 marks — 0.525 each, which is exactly 1.25 × 0.62 − 0.25.

Now run the same paper at 55% accuracy. Attempting everything gives **35.00 marks**. A target of 40 is not reachable at 55%, however many questions you attempt, because the ceiling at 100% attempt rate is 80 × (1.25 × 0.55 − 0.25) = 35.00. That is the useful thing a calculator tells you and a strategy article does not: the constraint is accuracy, not effort.

For the 27 December Mains the arithmetic scales without changing. At 60% accuracy, attempting all 160 questions gives 160 × 0.50 = **80 marks out of 200**.

## What the December dates actually are

The IBPS 2026–27 calendar is described by IBPS itself as tentative and subject to change, and it lists the RRB Office Assistant mains on **30 January 2027** (IBPS calendar, 16 January 2026; Times of India, 29 November 2026). The RRB Officer Scale I mains is on **20 December 2026** (IBPS calendar). Clerk provisional allotment is listed for **March 2027, tentative** (IBPS CSA-XVI window notice, 1 August 2026). The RRB Office Assistant cycle carries **8,222 vacancies** (Times of India, 29 November 2026).

The prelims runs four shifts a day: reporting at 08:00, 10:15, 12:30 and 14:45, with the handwriting sample taken five minutes before the paper starts at 09:00, 11:15, 13:30 and 15:45 (Jagran Josh, 4 December 2026). Your shift is on your call letter, not on any site.

## The tool

The attempt budget calculator on this page takes three inputs — questions attempted, your accuracy on those questions, and a target net score — and prints the marks curve.

- The **answer-sheet strip** colours all 80 cells green, rust or blank, so you see the correct-to-wrong ratio before you read a single number.
- The **curve** plots net marks against accuracy and marks the point where it crosses zero. Everything left of 20% is shaded, because that is where attempting costs you a rank.
- The **reverse solver** answers the other version of the question: at your accuracy, how many attempts does a target of 40 marks need? At 62% it needs 76.19, so 77 questions. At 55% it needs 91.43, which the 80-question paper cannot supply — and the page says so instead of printing a number above 80.

Nothing leaves your browser. There is no server call, no analytics pixel and no font fetch, so it computes the same offline in a metro tunnel as it does on wifi.

## Questions

**Is the negative marking really 0.25?** Yes, on both papers. The RRB Office Assistant prelims is +1 / −0.25 (Jagran Josh, 4 December 2026) and the Clerk Mains is 0.25 negative across 160 questions and 200 marks (Jagran Josh, 1 December 2026).

**So what accuracy do I need before guessing is worth it?** Exactly 20%. That is the point where 1.25p − 0.25 equals zero, not a rule of thumb.

**Does attempting everything always beat attempting selectively?** Only when the questions you add are answered above 20% accuracy. At 62% on an 80-question paper, attempting all 80 scores 42.00 and attempting 60 scores 31.50. Selective attempting wins when the questions you skip are the ones you would have got wrong.

**Why is the page capped at 80 questions?** Because the RRB Office Assistant prelims has 80. For the Clerk Mains, change the number to 160 — the formula is identical.

**What if my target needs more attempts than the paper holds?** The page refuses to print a number above 80 and shows the ceiling instead. At 55% accuracy the ceiling is 35.00 marks.

**When is the next date I should watch?** The RRB Office Assistant mains on 30 January 2027 and the Clerk provisional allotment in March 2027, both from the IBPS calendar of 16 January 2026 and the CSA-XVI notice of 1 August 2026.

## One line to keep

On an 80-question paper at 62% accuracy, attempting every question scores 42.00 marks and attempting 60 scores 31.50 — so the twenty questions you were going to skip are worth 10.50 marks, and the break-even for guessing is exactly 20%.

*Confirm your own date, shift and centre on your call letter at ibps.in. IBPS describes its calendar as tentative and reserves the right to change dates.*
