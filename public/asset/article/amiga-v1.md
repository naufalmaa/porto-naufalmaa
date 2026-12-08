[FACTS:
Title | Lead AI & Full-stack Engineer, Team 11
;; Role | Built the application end to end, from the hackathon to the handover
;; Client | AMIGA, a back-office service company in Bandung
;; Program | MAIN 2026 (Mastering AI for Nation-Building), AWS with Alkademi Foundation
;; Award | Hackathon Final Project winner, 1st of 12 teams
;; Period | October to December 2026
;; Status | Handed over to AMIGA's finance team for daily use
;; Stack | Python, FastAPI, PostgreSQL, React, TypeScript, OpenAI, Amazon Bedrock, FAISS, Cypress
]

[OG: /asset/projects/amiga/og.jpg]

[VIDEO: /asset/projects/amiga/tour.mp4 | /asset/projects/amiga/tour-poster.jpg | A short tour of the demo environment: the dashboard, a draft read by the AI, the tax step, the voucher simulation, the final voucher, and its audit trail. All companies, people, and amounts are fictional. | loop]

[STATS:
1st | of 12 teams in the MAIN 2026 hackathon
;; 8/8 | acceptance scenarios passing end to end in Cypress
;; 26 | rounds of changes from the client's feedback
;; 0 | vouchers issued without a human approval
]

## Overview {#overview}

AMIGA Robot Admin turns vendor invoices into official payment vouchers. A client's staff uploads an invoice as a PDF or a photo. The AI reads it, the system checks the numbers, completeness, and duplicates, and a finance reviewer approves it before a voucher is issued. The AI never approves anything.

The client is AMIGA, a back-office service company in Bandung that handles accounting, tax, and administration for other businesses. For its clients, AMIGA receives proofs of payment and invoices, then prepares the internal payment vouchers that the client's approver signs. AMIGA is the third party in the middle, and every voucher has to be right.

The project started as the final hackathon of MAIN 2026. Our team, Team 11, won first place out of 12 teams and was chosen to keep working directly with AMIGA. The application is now being handed over to AMIGA's finance team for daily use. Mr. Ishak, Mr. Ali, and Mr. Suryaman were my teammates: we brainstormed the problem and shaped the flow together. I built the application and carried it from the hackathon to the handover, as the team's lead AI and full-stack engineer.

## The problem {#problem}

Before the app, every invoice was typed again by hand. Entering one invoice took 5 to 10 minutes, and preparing the voucher another 5 to 15. The risks were the usual ones: a wrong amount, a wrong bank account number, a total that did not add up, or the same invoice paid twice. Changes and approvals were not recorded anywhere, so nobody could say who changed what.

The brief from AMIGA's owner was simple: make the voucher fast, but never let speed hide a mistake.

```flow
Upload | PDF or photo, one or many invoices per file | #reads
Read | AI fills a draft, then stops | #reads
*Check | Rules check totals, fields, duplicates, accounts | #rules
Approve | A finance reviewer who did not submit it | #rules
Voucher | Official PDF, handed to the client | #owner
```

```glossary
Voucher | Voucher Pengeluaran, the internal payment voucher that the client's approver signs
PIC | Person in charge at the client company, who submits invoices
PPh | Indonesian income tax withheld from a payment, such as PPh 23 on services
SoD | Segregation of Duties: the person who submits a document cannot approve it
RAG | Retrieval-augmented generation: the assistant answers from the finance SOP, with sources
```

## The AI only reads {#reads}

The first design decision was where the AI stops. It reads the invoice and fills a draft: vendor, invoice number, date, line items, total, and bank account. It also suggests the withholding tax for each invoice. Then it stops. The draft waits for the client's PIC, who checks each invoice next to the original file, edits what is wrong, and sends it on.

- **One file, many invoices.** Clients often send one PDF with several invoices, tax invoices, and timesheets inside. The app scans it in groups of pages, splits it into one proof per invoice, and lets the PIC adjust the page ranges.
- **Photos too.** JPG, PNG, and WEBP photos are rotated, resized, and turned into a one-page PDF. The original photo is kept.
- **Tax as a suggestion.** The AI suggests PPh 21, PPh 23, PPh 4(2), PPh 26, or no withholding, and computes the tax base from the service lines. The PIC must still choose the tax for every proof before the draft can be sent.
- **When the AI is down.** If the AI fails or is switched off, the upload becomes a manual draft with a clear message, rule-based tax suggestions still work, and the PIC can retry the AI for the proofs that failed.

[CAROUSEL:
/asset/projects/amiga/upload.webp | Creating a voucher: the client, category, who submits and who approves, then the AI reading mode.
;; /asset/projects/amiga/draft-editor.webp | The draft editor: the original invoice on the left, the data the AI read on the right, one tab per proof.
;; /asset/projects/amiga/tax.webp | The tax step: the system's suggestion per proof, and whether the tax is deducted from or added to the payment.
;; /asset/projects/amiga/simulation.webp | The voucher simulation, marked as a simulation, so the PIC sees the result before sending it.
]

## Rules, roles, and the audit trail {#rules}

Every draft goes through the same checks, run by code, not by the AI. Each problem gets a code and a reason in plain Indonesian, so the PIC knows what to fix.

- **Completeness.** A missing vendor, number, date, or total blocks the draft.
- **Numbers.** If the line items do not add up to the invoice total, the draft is blocked.
- **Duplicates.** Invoice numbers and vendor names are normalised before they are compared, so `INV-001` and `inv 001` are the same invoice.
- **Accounts.** A bank account that differs from the vendor's verified account blocks the draft. An account not yet verified must be confirmed by the reviewer, with how it was checked.
- **Mixed vendors.** Several vendors in one voucher is a warning that the PIC confirms with a reason.

The people side matters as much. The app has five roles: the client's PIC, intake support, finance reviewer, service lead, and system admin. Every action is checked on the server. Clients only see their own documents. Whoever submits or edits a document cannot approve it: if they try, the approval is refused and the document moves to another reviewer automatically. The reviewer does not edit data either, and can only approve or return it to the PIC with a reason.

Every upload, status change, edit (old value and new value), approval, return, and download is written to an audit log that a database trigger keeps append-only. Not even the system admin can change it.

[CAROUSEL:
/asset/projects/amiga/exception.webp | A draft blocked by the system: the line items do not add up to the invoice total.
;; /asset/projects/amiga/review.webp | The finance reviewer's view: read only, an account check to confirm, then approve or return to the PIC.
;; /asset/projects/amiga/audit-sod.webp | The audit trail of a document whose uploader tried to approve it: refused under Segregation of Duties and moved to another reviewer.
;; /asset/projects/amiga/voucher.webp | The issued voucher: the client's letterhead, one line per item, the total paid, and the signature boxes.
]

## Built with the owner {#owner}

Winning the hackathon was the start, not the end. After the demo, the app went to AMIGA's owner and finance team, and their feedback came in rounds. I tracked every request as a small task with an ID, a status, and the commit that closed it. There were 26 rounds between October and December 2026. A few of them changed the product more than any feature I had planned:

- **The voucher had to look like theirs.** The layout follows AMIGA's own voucher samples: the header data, the table columns, one line per invoice, and signature boxes that never break away from the total.
- **Tax per proof, not per voucher.** One voucher can mix goods and services, so the tax is chosen per invoice, and deducted from or added to the payment.
- **A screen like their accounting software.** The draft editor became a full-screen form with the proof in a pop-up and a mark for each complete invoice, because that is how the finance team already works.
- **Less dependence on the AI.** A "total only" mode, automatic subtotals, and a manual path for every field, so the team can keep working on a bad day.
- **Guides inside the app.** Step-by-step tours for each role that open the right tabs and can be replayed.

[CAROUSEL:
/asset/projects/amiga/dashboard.webp | The dashboard: what needs action now, documents per status, invoices in, vouchers issued, and the first-pass rate.
;; /asset/projects/amiga/dashboard-trend.webp | Daily trend, processing speed, issue types, and payment value per client and vendor.
;; /asset/projects/amiga/queue.webp | The queue for the service lead: workload per reviewer and every document with its status and due date.
;; /asset/projects/amiga/voucher-table.webp | All vouchers, grouped by client with subtotals, filtered by vendor, status, and date, and exported to CSV.
]

## An assistant that knows the SOP {#assistant}

AMIGA's finance SOP is the source of truth for how a voucher is handled. The assistant answers questions from it with retrieval over the SOP (FAISS and embeddings), cites its sources, and remembers similar past questions. It also answers questions about the queue from live data, limited to what the user is allowed to see. A Telegram bot gives the same assistant on the phone, plus uploads and status checks. Accounts are linked with a one-time code, so no password is ever typed into a chat.

![The assistant answers from the SOP and from the live queue: four documents ready for review, and what to do when a vendor's account is not verified yet.](/asset/projects/amiga/assistant.webp)

## From hackathon to handover {#handover}

The hackathon version ran on AWS: Amazon Bedrock (Nova Lite) read the invoices and Titan made the embeddings. That fit the program, but not the client. AMIGA needed something it could own, run, and pay for on its own.

```arch
Before: React app > FastAPI on an AWS server > *Amazon Bedrock: Nova Lite and Titan embeddings > PostgreSQL and S3
After: React app > FastAPI on AMIGA's own VPS, by script or Docker > *Swappable AI: OpenAI by default, Bedrock as an option > PostgreSQL and local storage
```

- **The AI provider is a setting.** OpenAI or Bedrock, and every model, is chosen in the configuration file without touching the code. The SOP index rebuilds itself when the embedding model changes.
- **Cost is visible.** Each submission records which model read it and what it cost, so AMIGA can see the AI bill per voucher.
- **Install without me.** A deploy script for a plain Ubuntu server, a Docker Compose option with HTTPS, and seven short guides in Indonesian: the server, the OpenAI key, the domain, switching models, Docker, running locally, and the AWS alternative.
- **Tested before handing over.** About 500 pytest tests and the 8 acceptance scenarios from the PRD run end to end in Cypress: the normal flow, multi-line invoices, an optional bank account, duplicates, Segregation of Duties, client isolation, the audit trail, and a fix by the PIC.

The PRD set targets for the pilot: reading an invoice in 15 seconds or less, loading the queue in 2 seconds, building a voucher in 3 seconds, and letting no duplicate through without a flag. These are targets, and AMIGA will measure them in daily use.

## MAIN and the certification {#main}

MAIN, Mastering AI for Nation-Building, is a five-month AI career program by AWS with the Alkademi Foundation and the ITB Alumni Association, run through the Bandung vocational training center. It moves from self-study to instructor-led classes, and ends with project-based learning for real clients.

During the program I earned the **AWS Certified AI Practitioner** certification. The final hackathon of Phase 3, Project Based Learning, ran in Bandung from 12 to 16 October 2026. Our team built AMIGA Robot Admin in that week, won as the Hackathon Final Project winner, and was then asked to take it all the way to the client.

## What I learned {#lessons}

**Decide where the AI stops.** Saying "the AI only reads" made every other decision easier: what the rules check, who approves, and what to do when the AI is down.

**Rules earn trust, not accuracy alone.** The finance team trusted the drafts once they saw that a wrong total or a repeated invoice was always caught by a rule they could read.

**The client's format is the spec.** The biggest changes came from AMIGA's own vouchers and habits, not from my feature list.

**Hand over what they can run.** A swappable AI provider, a cost per voucher, and install guides in their language matter more after the handover than any model choice.

## What comes next {#next}

- Measure the PRD targets in daily use at AMIGA and adjust the reading mode per client.
- Let the admin add voucher categories without a code change.
- Finish the open questions with the owner, such as the voucher number format.

```callout
Want to see how it works?
Everything above comes from a demo environment with fictional data. If you would like a live walkthrough, send me a direct message on [LinkedIn](https://www.linkedin.com/in/naufal-muhamad-adzkia/) and I will be happy to show you around.
```

*This article describes work done with Team 11 in the MAIN 2026 program for AMIGA. All screenshots and videos use a demo environment with fictional companies, people, invoices, and amounts. No client data is shown.*
