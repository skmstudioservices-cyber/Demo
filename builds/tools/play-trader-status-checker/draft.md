# Google Play's trader declaration is due 1 February 2027 — and the address you declare is public from 1 March

**Status:** publish-ready draft · **Target keyword:** google play trader status · **Word count:** ~1,190 (body, excluding sources)

---

Every active Google Play developer account has to declare, in Play Console, whether it is a **trader** under EEA and UK law by **1 February 2027**. That includes accounts that never publish in Europe: Google's own help page says it applies to all active developer accounts, "regardless of where apps are targeted or distributed" (Google Play Console Help, "Trader status declaration", read 30 December 2026).

What follows is the reason developers are talking about it. If you declare as a trader on a personal developer account, Google says you must provide a contact phone number to be displayed on Google Play — "be aware that your address will also be publicly displayed" (same page, read 30 December 2026). The Verge reported on 26 November 2026 that the contact details will be public worldwide, not only in Europe, and that Google does not accept PO boxes for developer payment profile addresses. One independent developer told The Elec they were considering renting a private office to comply (The Verge, 26 November 2026).

So the question is not "what is a trader" in the abstract. It is: **does this apply to me, and what does it put on the internet?**

## The four criteria Google prints

Google's help page points to a non-exhaustive list of criteria from European Commission guidance (Section 2.2, "The concept of trader"):

- **Profit-seeking motive** — you receive or intend to receive remuneration for your apps (paid apps, in-app purchases, ad-sponsored apps) on a regular or commercial basis.
- **Transaction volume** — a high or consistent number, amount, or frequency of transactions.
- **Business setup** — you manage your app development and publishing as a business.
- **Legal status** — you have a legal status, such as a D-U-N-S number, that enables you to engage in commercial activities.

Google's page adds a plain-language definition — a trader is any natural or legal person acting for purposes relating to their trade, business, craft or profession; a personal hobby is unlikely to be a trader (read 30 December 2026). Android Authority's reading of the same page, on 26 November 2026, is blunter: declare as a trader if you have ad-supported apps, paid apps, or apps with in-app purchases. And Google adds a gate: if you don't distribute apps in the EEA or the UK, you can declare as a non-trader (read 30 December 2026).

## What goes public, and when

From **1 March 2027**, the day Google Play moves to an online marketplace model in the EEA and the UK, Google's help page says users everywhere will see: your contact details, including a phone number and address for an individual trader account; your D-U-N-S number, in the "App support" section; and a link to your app's terms of service, if you provided one. Users in the EEA and UK will also see your developer or trader name replace Google in the "Offered by" field, and your self-certification that you offer products or services that comply with local laws (Google Play Console Help, read 30 December 2026).

## What happens if you miss it

Google's page is explicit. Failure to declare by 1 February 2027 "may trigger enforcement including app update blocks and removal from the Play Store globally". Misrepresenting your status — declaring non-trader to bypass verification — "may result in account suspension or termination globally" (Google Play Console Help, read 30 December 2026). Under the EU Unfair Commercial Practices Directive and the UK Digital Markets, Competition and Consumers Act, falsely claiming non-trader status is prohibited.

Google told The Verge on 26 November 2026, in a statement from spokesperson Dan Jackson, that it is "exploring ways to minimize the developer information displayed publicly while making sure users can still easily reach developers for support". That is a statement of intent, not a change to the page as read on 30 December 2026.

## Score yourself in thirty seconds

We built a small checker that does the arithmetic on Google's own four criteria. Each criterion is a yes or no; the score is out of 100:

**T = 30·R + 20·V + 25·B + 25·L**

where R is revenue (weight 30), V is regular or high volume (20), B is running it as a business (25), and L is a legal status such as a company, GST registration or a D-U-N-S number (25). Below 25 reads as non-trader likely, 25–49 is unclear, 50 and above reads as trader likely. The checker also counts the days to 1 February 2027 and to 1 March 2027 from whatever date you read it, and it overrides the score when you answer that you do not distribute in the EEA or the UK.

It runs offline in the browser, shows its own formula and prints a 10-assertion self-check on load. Read as of 30 December 2026 it shows 33 days to the declaration deadline and 61 days to public display.

This is arithmetic on published criteria, not a legal determination. Google's page says it "cannot evaluate your business activities or provide legal determinations of your trader status" and recommends a legal professional if you are unsure (read 30 December 2026).

## Where to declare it

Account level: Play Console → **Manage account › Account details › About you**. If you are a trader, confirm trader status for each app under **Monitor and improve › Policy and programs › App content** (Google Play Console Help, read 30 December 2026). It is separate from the D-U-N-S developer identity verification — Google says a trader's existing D-U-N-S number is displayed on the app's detail page.

## FAQ

**Is a free app with ads a trader?**
Android Authority, 26 November 2026, reads Google's page as saying yes: ad-supported apps, paid apps, and apps with in-app purchases are the trader cases. The help page's own criterion is a profit-seeking motive — you receive or intend to receive remuneration for your apps (read 30 December 2026).

**I don't publish in Europe. Do I still have to declare?**
Yes — the declaration is required for all active developer accounts. But Google's page says that if you don't distribute apps in the EEA or the UK, you can declare as a non-trader (read 30 December 2026).

**Does the declaration replace the D-U-N-S verification?**
No. Google calls it a separate process; if you are a trader, the D-U-N-S number you already provided is displayed on your app's detail page (read 30 December 2026).

**Can I use a PO box?**
The Verge reported on 26 November 2026 that Google does not accept PO boxes for developer payment profile addresses. Treat that as reported, not as wording on Google's help page.

**What exactly is shown for a personal account?**
A contact phone number and your address — Google's page says the address will also be publicly displayed, and The Verge reported on 26 November 2026 that the display is worldwide (read 30 December 2026). The display starts 1 March 2027.

---

**Sources**

1. Google Play Console Help, "Trader status declaration" — https://support.google.com/googleplay/android-developer/answer/17594752 — read 30 December 2026.
2. The Verge, "Android app developers will soon have to share their address publicly" — https://www.theverge.com/tech/1043228/android-play-store-google-developer-address-eu — 26 November 2026.
3. Android Authority, "New Play Store requirements force app developers to publish their addresses online" — https://www.androidauthority.com/google-forcing-developers-publish-addresses-online-3739622/ — 26 November 2026, updated 30 November 2026.
4. 9to5Google, "Android app developers will have to publicly post address, phone number in 2027" — https://9to5google.com/2026/11/27/android-app-developers-will-have-to-publicly-post-address-phone-number-in-2027/ — 27 November 2026.
