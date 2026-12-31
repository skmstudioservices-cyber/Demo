# Is this e-challan SMS real? Five checks before you pay

*Publish-ready draft for skmtools. Trend first, tool second. Every figure carries its source and date.*

---

On 30 December 2026 the Ministry of Road Transport and Highways (MoRTH) issued an advisory about a message millions of Indian motorists have now received: an SMS or WhatsApp message claiming a traffic challan is pending and pressing you to pay at once. The advisory says the messages may look genuine and may even quote your correct vehicle registration number — and that this does not guarantee their authenticity (PIB, PRID 2357160, 30 December 2026).

The same day, Uttarakhand's Special Task Force said a fake traffic-challan APK file had been circulated to about 30,000 people, with around 130 people believed affected in the state and 13 complaints filed on the National Cyber Crime Reporting Portal (PTI, 30 December 2026). One Dehradun case involved ₹1.50 lakh taken after the file was installed (ThePrint Hindi / PTI, 30 December 2026).

So the question is no longer whether these messages exist. It is a single, practical question: **is the message on my phone real?**

## What the advisory says to check

The ministry names two things a motorist can verify before paying anything.

**1. The sender ID.** "Genuine SMS communications from the Transport ecosystem are sent only through authorised Sender ID such as VAAHAN." A message from an unknown or unauthorised sender ID — especially one carrying a shortened or suspicious payment link — should be treated as fraudulent (PIB, 30 December 2026).

**2. The payment page.** Challan details should be checked, and paid, only on the official e-Challan portal: **echallan.parivahan.gov.in** or **echallan.parivahan.nic.in**. Type the address into the browser yourself; do not tap the link in the message.

The advisory adds three more precautions. Never install an APK file received through SMS, WhatsApp or another messaging platform, even one named e-Challan, RTO or Parivahan. Never share an OTP, UPI PIN, password or card detail — the e-Challan service never asks for these through calls, emails, messages or links. And if you have already clicked a link, installed a file or shared banking details, secure the device and bank account, then call the National Cyber Crime Helpline **1930** or file at **cybercrime.gov.in** (PIB, 30 December 2026).

## Why a correct number plate proves nothing

The detail that trips people up is the one the advisory calls out directly: a message can quote the correct vehicle registration number and still be fraudulent. The link or QR code leads to a fake website that resembles the official portal and is built to steal personal information, banking details and One-Time Passwords (PIB, 30 December 2026).

This is not a one-state problem. Karnataka's Cyber Command busted a network that circulated a fake "PARIVAHAN.APK" through SMS links and Telegram, impersonating the traffic-challan portal (The Hindu, 7 December 2026). Deoghar police in Jharkhand arrested nine people over fake government apps and recovered 13 SIM cards (The420, 5 December 2026). The pattern is the same each time: a believable message, a link or a file, and a request for something you should never give.

## The five-step verifier

Reading the advisory is one thing; applying it to the message on your phone at 11 pm is another. So we built a free checker that does the arithmetic for you.

Answer five questions about the SMS — the sender ID, where the link goes, whether it carries an APK, what it asks for, and the tone. Each answer adds points to a risk score out of 100, weighted by the advisory's own signals: the sender ID, the link and an APK file carry 25 points each, a request for an OTP or UPI PIN carries 15, and a threat or deadline carries 10.

- **0–14:** consistent with the advisory — still verify on the portal.
- **15–44:** suspicious — do not click; verify on the portal.
- **45–100:** treat as fraudulent — do not click, do not pay.

The tool shows its working: the score, the weight of each check, and the sum. It never connects to any portal and never sees your SMS. It is a checklist, not an oracle — the only place a real challan can be confirmed is the official portal.

## What to do next

If the score comes back high, do three things. Do not tap the link. Type **echallan.parivahan.gov.in** into the browser and check the challan with your vehicle registration number. If the fine is not there, do not pay through the message.

If you have already clicked or installed something, act now: secure the device and your bank account, call **1930**, and file at **cybercrime.gov.in**. The advisory also says suspicious activity may be reported to the police.

## FAQ

**My SMS quoted my correct vehicle number. Is it real?**
No. The advisory says a message may look genuine and may even quote the correct vehicle registration number, and that this does not guarantee its authenticity (PIB, 30 December 2026).

**Can I check a challan without paying anything?**
Yes. Enter the vehicle registration number or challan details on the official e-Challan portal. If the fine does not appear there, do not pay through the message.

**What if I already installed the APK?**
Stop using the phone for banking, contact your bank to secure the account, and report on the National Cyber Crime Helpline 1930 or at cybercrime.gov.in. The advisory also says you may report to the police.

**Is an e-Challan app from a WhatsApp message ever genuine?**
No. The advisory says never install APK files received through SMS, WhatsApp or other messaging platforms, even if they carry the name e-Challan, RTO or Parivahan.

**Does the checker connect to the government portal?**
No. It only applies the advisory's rules to the answers you give and shows the arithmetic. To see a real challan, type echallan.parivahan.gov.in into the browser yourself.

---

**Run the five checks → skmtools /echallan-sms-verifier/**

*Sources: PIB / MoRTH advisory, PRID 2357160 (30 December 2026); The Indian Express (30 December 2026); The Economic Times (30 December 2026); PTI, Uttarakhand STF (30 December 2026); ThePrint Hindi / PTI (30 December 2026); The Hindu (7 December 2026); The420 (5 December 2026).*

*This is an independent tool, not affiliated with MoRTH or the e-Challan service. It cannot confirm whether a specific challan is real; only the official portal can.*
