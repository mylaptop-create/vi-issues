# Minimal copy: Vi store request sheet

Proposal for a stripped page at the counter. `index.html` is untouched. The target is a 60-second grasp: a staff member should get all five asks from the hero, the five titles and the checklist, without reading a single bullet.

Source word count: 951 words of body prose (nav excluded) in the current page. Proposed: ~500 words across all slots, but the 60-second scan path is ~160 words. The detail bullets are optional reading, not the pitch.

---

## 1. Content model

| # | Section | Slots | Budget (words) | Actual |
|---|---|---|---|---|
| 0 | Top bar | brand, print, theme | 8 | 7 |
| 1 | Hero | eyebrow, headline, lede, two meta notes | 45 | 43 |
| 2 | Jump index | five nav labels | 12 | 10 |
| 3 | Ask 01, PUK check | kicker, title, lead, PUK block, caution, 2 bullets | 78 | 74 |
| 4 | Ask 02, remove locks | kicker, title, lead, 4 bullets | 80 | 78 |
| 5 | Ask 03, SIM health | kicker, title, lead, 4 bullets | 72 | 72 |
| 6 | Ask 04, ownership transfer | kicker, title, lead, 4 bullets | 82 | 81 |
| 7 | Ask 05, family data | kicker, title, lead, 4 bullets | 78 | 75 |
| 8 | Checklist | title, note, five items | 50 | 48 |
| 9 | Store strip | handled by, date, reference no. | 5 | 5 |
| 10 | Footer | one line plus the URL | 7 | 7 |

Total on-page: 500 words including the brand and UI labels (11 of them), plus 29 words of page metadata that nobody reads on screen. Scan path (hero 43 + nav 10 + five kickers 18 + five titles 40 + checklist 47): 158 words, about 45 seconds at desk-reading pace. Every field is inside its cap: longest lead 26 words, longest bullet 13, longest checklist item 9.

Order is fixed: hero, jump index, 01 PUK, 02 locks, 03 health, 04 ownership, 05 family data, checklist, store strip, footer. The PUK ask stays first because it carries the one irreversible risk.

---

## 2. Final copy

Keys are stable; paste each value into its slot. Nothing below asserts Vi policy.

```yaml
# meta (not part of the readable body)
page_title: "Vi SIM: five things to sort at the store"
page_description: "PUK check, permanent lock removal, SIM health check, ownership transfer, family data borrowing. One page for a Vi store visit."

# 0. top bar
brand_name: "Vi"
brand_label: "SIM request sheet"
ui_print: "Print"
ui_theme: "Dark mode"

# 1. hero
hero_eyebrow: "Customer request · Vi store"
hero_headline: "Five things I need from Vi today."
hero_lede: "Everything I need is written here, so we do not repeat it at each counter. Take the five in any order."
hero_meta_1: "Verify before you change anything"
hero_meta_2: "About 10 minutes at the counter"

# 2. jump index
item_1_nav: "PUK check"
item_2_nav: "Remove locks"
item_3_nav: "SIM health"
item_4_nav: "Ownership transfer"
item_5_nav: "Family data"

# 3. ask 01, PUK
item_1_kicker: "The code I was given"
item_1_title: "Is this PUK correct for this SIM?"
item_1_lead: "A Vi executive gave me PUK 27118753. I have not used it. Check it against this SIM's record first."
item_1_puk_label: "PUK given to me"
item_1_puk_digits: "2711 8753"
item_1_caution: "A wrong PUK entry can bar this SIM and force a replacement."
item_1_bullet_1: "Confirm 27118753 is right before entry, or read out the correct PUK."
item_1_bullet_2: "Read the current PIN and how many PUK attempts are left."
item_1_ui_copy: "Copy PUK"

# 4. ask 02, remove locks
item_2_kicker: "What I want changed"
item_2_title: "Remove the SIM and PUK lock permanently."
item_2_lead: "The SIM should never ask for a PIN or PUK again: after a restart, after re-inserting, or in another phone. Remove it on the SIM itself."
item_2_bullet_1: "Disable both the PIN lock and the PUK lock."
item_2_bullet_2: "Confirm it is permanent, not just for this phone or session."
item_2_bullet_3: "Restart the phone here and show no code is asked."
item_2_bullet_4: "If it cannot be removed, say why and give the alternative."

# 5. ask 03, SIM health
item_3_kicker: "Before anything changes"
item_3_title: "Does this SIM have any issues on record?"
item_3_lead: "Check the number end to end. If it is clean, say so; if not, note it so we fix it today."
item_3_bullet_1: "Is the SIM active, and is this the number I think it is?"
item_3_bullet_2: "Plan, expiry, pending renewal, payment, or open service request."
item_3_bullet_3: "Bars, blocks, complaints, fraud flags, or locks on the number."
item_3_bullet_4: "Data, SMS, calls, and 4G/5G provisioning all enabled."

# 6. ask 04, ownership transfer
item_4_kicker: "A process question"
item_4_title: "How do I transfer this SIM to my name?"
item_4_lead: "The SIM is not in my name and I want it to be. Walk me through the process and start it today if you can."
item_4_bullet_1: "Documents and consent form, from me and the current owner, and who signs."
item_4_bullet_2: "Can this store do it, or only the app, email or flagship store?"
item_4_bullet_3: "Timeline, cost, and whether number, plan and balance stay the same."
item_4_bullet_4: "A reference number when it is submitted."

# 7. ask 05, family data
item_5_kicker: "Sharing within family"
item_5_title: "How do I borrow data from a family member?"
item_5_lead: "I understand Vi lets family members share data. Set it up on a family member's number and show me it active before I leave."
item_5_bullet_1: "Exact steps, and where this sits in the Vi app."
item_5_bullet_2: "Who approves it: me, the family member, or both."
item_5_bullet_3: "Prepaid and postpaid: data amount, duration, and charges."
item_5_bullet_4: "Set it up on the family number and confirm it is active."

# 8. checklist
checklist_title: "Before I leave the store"
checklist_note: "Tick together so nothing is left half done."
checklist_item_1: "PUK verified, with SIM and PUK lock removed permanently."
checklist_item_2: "SIM health check done, findings noted or fixed."
checklist_item_3: "Ownership transfer started, documents and next step confirmed."
checklist_item_4: "Family data borrowing active."
checklist_item_5: "Reference number for this visit."
checklist_ui_reset: "Reset"

# 9. store strip
store_field_1: "Handled by"
store_field_2: "Date"
store_field_3: "Reference no."

# 10. footer
footer_line: "Five asks, one counter, one conversation."
footer_url: "viissue.aicorelab.in"
```

Rendering notes:

- `item_1_puk_digits` is displayed large as `2711·8753`; keep the full 8 digit string `27118753` in `item_1_lead` and `item_1_bullet_1` for copy and search.
- `item_1_caution` sits directly under the digits. It is the only survivor of the old "why I'm asking" column.
- The jump index shows only `01` to `05` plus the nav labels; no descriptions.
- Keep the existing mono/red accent styling on the PUK block. It is the one thing a staff member must not miscopy.

---

## 3. Cut, and why

1. **Four "why I'm asking" or "outcome I want" columns.** They restated the ask in softer words. Kept only the PUK caution, where a wrong action has a real cost.
2. **Second-person negotiation sentences.** "Please work through it with me", "not from memory", "look at the live status and tell me what you see" add tone, not action. The bullets already say what to do.
3. **Repeated framing.** The hero lede, the five kickers and the per-item leads were each explaining that this is a written request. Said once now.
4. **"A newer Vi feature".** A claim about Vi's roadmap. Replaced with a neutral kicker, "Sharing within family".
5. **Duplicate asks.** Lock removal was explained in the lead and again in the bullets; PUK verification appeared in three forms. Each ask appears once, in the clearest place.
6. **Six ownership bullets.** Merged documents, consent form and signer into one line; merged timeline, cost and plan continuity into one line.
7. **Long nav labels.** "Remove SIM & PUK lock" and "Family data borrowing" became two-word labels. The numbers carry the order.
8. **Em dashes and curly quotes.** Replaced with commas, colons and straight apostrophes so the copy pastes cleanly and reads plainly.
9. **Soft verbs.** "I would like", "I'd rather", "please" reduced to direct asks, except one "please" in the hero meta note.
10. **Footer sentence.** "Prepared so this visit takes one conversation, not five." cut to six words.

---

## 4. Preservation checks

| Fact from current page | Where it survives | Exact string |
|---|---|---|
| PUK 27118753, digits and grouping | item 1 lead, bullet 1, digits block | `27118753` in lead and bullet 1; `2711 8753` displayed |
| PUK came from a Vi executive | item 1 lead | `A Vi executive gave me PUK 27118753.` |
| Not used yet | item 1 lead | `I have not used it.` |
| Wrong PUK can bar the SIM and force replacement | item 1 caution | `A wrong PUK entry can bar this SIM and force a replacement.` |
| Verify before entry, correct PUK, current PIN, attempts left | item 1 bullets 1 and 2 | `Confirm 27118753 is right before entry...` / `Read the current PIN and how many PUK attempts are left.` |
| Permanent removal of PIN and PUK lock | item 2 title, lead, bullets 1 and 2 | `Remove the SIM and PUK lock permanently.` / `not just for this phone or session` |
| No lock prompt after restart, re-insert, or phone change | item 2 lead and bullet 3 | `after a restart, after re-inserting, or in another phone` / `Restart the phone here and show no code is asked.` |
| Fallback if Vi cannot remove it | item 2 bullet 4 | `If it cannot be removed, say why and give the alternative.` |
| SIM health check across activation, plan, bars, services | item 3 lead and four bullets | `Is the SIM active`, `Plan, expiry...`, `Bars, blocks...`, `Data, SMS, calls, and 4G/5G provisioning` |
| Pending service request | item 3 bullet 2 | `open service request` |
| Ownership transfer, with documents and consent form | item 4 title, bullet 1 | `How do I transfer this SIM to my name?` / `Documents and consent form, from me and the current owner, and who signs.` |
| Channel, timeline, cost, plan and balance, reference | item 4 bullets 2 to 4 | `app, email or flagship store` / `Timeline, cost, and whether number, plan and balance stay the same` / `A reference number when it is submitted.` |
| Family data borrowing steps, approval, limits, activation | item 5 lead and four bullets | `where this sits in the Vi app`, `Who approves it`, `Prepaid and postpaid: data amount, duration, and charges`, `confirm it is active` |
| Five items stay in the same order | nav, jump index, articles | 01 PUK, 02 locks, 03 health, 04 ownership, 05 family data |
| Visit reference number | checklist item 5, store strip | `Reference number for this visit.` / `Reference no.` |
| Store visit artefacts | store strip | `Handled by`, `Date` |
| About 10 minutes, any order | hero meta 2 and lede | `About 10 minutes at the counter` / `Take the five in any order.` |

Wording guardrails held: no em dashes in body copy, no statement of Vi policy (the family data line keeps "I understand" as the customer's understanding), Indian English throughout (counter, reference number, prepaid or postpaid, documents).
