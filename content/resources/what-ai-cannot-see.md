---
title: "What AI Cannot See: The Challenge of Accessing Investigative Data"
description: "How do you verify a 1996 factory purchase when the ownership records start in 2001? Bryan Rosenthal explores what AI can access in due diligence and how investigators can report gaps in the evidence."
seoTitle: "What AI Cannot See in Due Diligence | Clarytas"
seoDescription: "What AI can and cannot access in due diligence research, and how investigators should report the gaps in the evidence. By Bryan Rosenthal, CEO of Clarytas."
date: 2026-12-15
updated: 2026-12-15
author: "Bryan Rosenthal"
category: "AI in Due Diligence"
image: "/blog/what-ai-cannot-see.jpg"
imageAlt: "Rows of old labelled drawers in an archive"
related: ["/solutions/corporate-investigations", "/glossary/source-of-wealth", "/industries/family-offices", "/platform"]
# Migrated from https://clarytas.com/what-ai-cannot-see/
---
Consider a hypothetical example. How would you investigate the source of wealth of a businessman who says he made his first million acquiring a factory in Moldova in the 1990s?

You might start with the corporate registry, look for coverage of the sale in the local press and check for disputes over the acquisition. But what if the registry only shows the current shareholders, the newspaper’s online archive begins in 2005 and the court requires a case number to retrieve older files?

This fictional case illustrates a broader point I discussed at [OSINT Moldova](https://www.linkedin.com/posts/osint-moldova_osintmoldova-operationarhiva-duediligence-activity-7531621416065179648-8Aa7)’s Operation M-03 “Arhiva” event in Chișinău earlier this month. When online research reaches its limits, investigators may need to turn to archives. Much of the discussion around AI in due diligence focuses on how well a model can analyze information. In practice, I often find myself asking a more basic question.

*What information can AI actually access?*

## What would it take to verify the sale?

Let’s take the hypothetical factory acquisition a step further. The businessman tells us he bought the factory directly from the state in 1996. His name appears on the company’s current registry extract. A recent interview in a business magazine repeats his account of the purchase.

We now have two sources. How much of his story have we independently verified?

The extract confirms his current shareholding. The interview tells us what he told the journalist. We still don’t know who acquired the factory in 1996, what they paid or when the businessman first took an ownership interest.

I’d start by establishing the factory’s name at the time of the sale. A former state enterprise may have changed its name several times. Its original name, the town where it operated and the approximate date of the transaction could be more useful search terms than the businessman’s surname.

From there, I’d look for a privatization notice, the results of the sale and the earliest available corporate filings. Each document answers a different question. An auction notice might give us the starting price. Reporting that figure as the amount the buyer paid would be a mistake.

## When the archive is online but the article is hard to find

In Moldova, I’d want to check both Romanian- and Russian-language reporting from the period. The company’s name might appear in translation, while the businessman’s surname could appear in several different spellings.

Even if a library has digitized every issue of a local newspaper, a keyword search may still come up empty. Older editions may be stored as scanned images. A crease down the middle of a page can be enough for optical character recognition software to misread the one name you’re looking for.

This is where a detail as simple as the auction date can save hours of work. With a date in hand, a researcher can go straight to the editions published in the days following the sale and review the business pages. If the collection is only available in a reading room, someone may need to visit the archive.

Once the relevant pages are available, AI can help transcribe and translate them, compare names across publications and build a timeline. I’d still check the original scan before relying on a purchase price, a date or a person’s name.

## What does database coverage include?

The same access issues come up in routine due diligence on companies established much more recently.

A court portal might identify the parties to a commercial dispute and list the hearing dates. The judgment may require a separate request. Without it, an investigator could establish that a supplier was sued and still be unable to say how the case ended.

There’s another distinction worth exploring when evaluating an AI platform. A data provider may let subscribers order historical filings through its website while supplying only current company details through its API. An analyst and an automated tool can use the same provider and have access to different records.

When a vendor says it covers a particular jurisdiction, I’d ask for a demonstration using a company that has changed hands. Can the platform identify the former shareholders? Can it show the filing that records the transfer? If the filing costs extra or requires a manual request, how will the analyst know?

## How to report a gap in the evidence

Returning to our factory, suppose we obtain an official record naming a holding company as the successful bidder. The earliest shareholder filing we can obtain for that holding company dates from 2001.

- **1996:** The holding company wins the auction.
- **Five-year gap:** When did the businessman acquire his stake?
- **2001:** A filing lists him as the majority shareholder.

Here’s how I’d describe the finding in a due diligence report.

> The 1996 auction results identify the holding company as the successful bidder. A 2001 filing lists the businessman as its majority shareholder. We could not establish whether he held an interest in the holding company at the time of the auction.

That five-year gap matters if the purpose of the investigation is to verify how he acquired his wealth. It also gives the team a specific follow-up request for the businessman. Can he provide the original share purchase agreement or a shareholder register from 1996?

## Back to the first million

Suppose we find the 1996 shareholder register tomorrow and it confirms that the businessman held a majority stake when the company won the auction. Have we verified how he made his first million?

We’ve answered the ownership question. We still need to understand how the factory generated wealth for him. Did he receive dividends, sell his shares at a profit or earn that money elsewhere? Each explanation points us toward a different set of records.

That’s why, when I review a finding in Claire AI, I want to be able to open the source and see how far the evidence takes me. AI can help piece together decades of records. The investigator still has to decide which missing fact could change the assessment.

Before signing off on a report, I come back to one question. If the reader followed every citation, would they be able to trace the first million, or only the ownership of a factory?
